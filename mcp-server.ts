import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const server = new Server(
  {
    name: "learnit-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Register Tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "list_curriculum",
        description: "List all courses, their chapters, and lessons to understand the current curriculum structure.",
        inputSchema: { type: "object", properties: {} },
      },
      {
        name: "create_course",
        description: "Create a new top-level course.",
        inputSchema: {
          type: "object",
          properties: {
            title: { type: "string" },
            description: { type: "string" },
            authorId: { type: "string", description: "User ID of the author" }
          },
          required: ["title", "description", "authorId"],
        },
      },
      {
        name: "create_chapter",
        description: "Add a chapter to an existing course.",
        inputSchema: {
          type: "object",
          properties: {
            courseId: { type: "string" },
            title: { type: "string" },
            order: { type: "number" },
          },
          required: ["courseId", "title", "order"],
        },
      },
      {
        name: "create_lesson",
        description: "Add a new lesson (slide) to a chapter. This creates a blank slide. Use update_lesson_config to add content.",
        inputSchema: {
          type: "object",
          properties: {
            chapterId: { type: "string" },
            title: { type: "string" },
            order: { type: "number" },
          },
          required: ["chapterId", "title", "order"],
        },
      },
      {
        name: "update_lesson_config",
        description: "Update the Markdown theory and Sandbox JSON config for a specific lesson (slide).",
        inputSchema: {
          type: "object",
          properties: {
            lessonId: { type: "string" },
            content: { type: "string", description: "Markdown and LaTeX theory." },
            sandboxConfigJson: { type: "string", description: "Stringified JSON object defining the interactive sandbox (playgroundType, graphType, variables, tools)." },
          },
          required: ["lessonId", "content", "sandboxConfigJson"],
        },
      }
    ],
  };
});

// Handle Tool Execution
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === "list_curriculum") {
      const courses = await prisma.course.findMany({
        include: {
          chapters: {
            orderBy: { order: 'asc' },
            include: { lessons: { orderBy: { order: 'asc' } } }
          }
        }
      });
      return { content: [{ type: "text", text: JSON.stringify(courses, null, 2) }] };
    }

    if (name === "create_course") {
      const course = await prisma.course.create({
        data: { title: String(args?.title), description: String(args?.description), authorId: String(args?.authorId || 'admin_user_id') }
      });
      return { content: [{ type: "text", text: `Course created with ID: ${course.id}` }] };
    }

    if (name === "create_chapter") {
      const chapter = await prisma.chapter.create({
        data: { courseId: String(args?.courseId), title: String(args?.title), order: Number(args?.order) }
      });
      return { content: [{ type: "text", text: `Chapter created with ID: ${chapter.id}` }] };
    }

    if (name === "create_lesson") {
      const defaultConfig = JSON.stringify({ playgroundType: '2D_MATH', graphType: 'SINE', variables: [], tools: [] });
      const lesson = await prisma.lesson.create({
        data: { 
          chapterId: String(args?.chapterId), 
          title: String(args?.title), 
          order: Number(args?.order)
        }
      });
      await prisma.slide.create({
        data: {
          lessonId: lesson.id,
          title: 'Introduction',
          order: 0,
          content: '## New Slide',
          sandboxConfigJson: defaultConfig
        }
      });
      return { content: [{ type: "text", text: `Lesson created with ID: ${lesson.id}` }] };
    }

    if (name === "update_lesson_config") {
      // Validate JSON
      JSON.parse(String(args?.sandboxConfigJson));
      
      const slide = await prisma.slide.findFirst({ where: { lessonId: String(args?.lessonId) }, orderBy: { order: 'asc' } });
      if (slide) {
        await prisma.slide.update({
          where: { id: slide.id },
          data: { 
            content: String(args?.content), 
            sandboxConfigJson: String(args?.sandboxConfigJson) 
          }
        });
      }
      return { content: [{ type: "text", text: `Lesson updated successfully.` }] };
    }

    throw new Error(`Tool not found: ${name}`);
  } catch (error: any) {
    return {
      content: [{ type: "text", text: `Error executing ${name}: ${error.message}` }],
      isError: true,
    };
  }
});

// Start Server using Stdio Transport
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("LearnIt MCP Server running on stdio");
}

main().catch(console.error);
