import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ErrorCode,
  ListToolsRequestSchema,
  McpError,
} from '@modelcontextprotocol/sdk/types.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const ADMIN_UUID = process.argv[2];

if (!ADMIN_UUID) {
  console.error("CRITICAL ERROR: MCP Server must be started with an ADMIN_UUID.");
  console.error("Usage: npx tsx scripts/mcp_server.ts <ADMIN_UUID>");
  process.exit(1);
}

const server = new Server(
  {
    name: 'learnit-admin-mcp',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Define Tools
const TOOLS = [
  {
    name: 'create_course',
    description: 'Create a new course. Automatically assigns the scoped admin as the author.',
    inputSchema: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        description: { type: 'string' },
        price: { type: 'number' },
        pricingType: { type: 'string', enum: ['FREE', 'PAID'] }
      },
      required: ['title', 'description']
    }
  },
  {
    name: 'update_course',
    description: 'Update an existing course. Only works if the scoped admin is the author.',
    inputSchema: {
      type: 'object',
      properties: {
        courseId: { type: 'string' },
        title: { type: 'string' },
        description: { type: 'string' },
        price: { type: 'number' },
        pricingType: { type: 'string', enum: ['FREE', 'PAID'] }
      },
      required: ['courseId']
    }
  },
  {
    name: 'delete_course',
    description: 'Delete a course.',
    inputSchema: {
      type: 'object',
      properties: {
        courseId: { type: 'string' }
      },
      required: ['courseId']
    }
  },
  {
    name: 'create_chapter',
    description: 'Create a chapter inside a course.',
    inputSchema: {
      type: 'object',
      properties: {
        courseId: { type: 'string' },
        title: { type: 'string' },
        order: { type: 'number' }
      },
      required: ['courseId', 'title', 'order']
    }
  },
  {
    name: 'create_lesson',
    description: 'Create a lesson inside a chapter.',
    inputSchema: {
      type: 'object',
      properties: {
        chapterId: { type: 'string' },
        title: { type: 'string' },
        order: { type: 'number' }
      },
      required: ['chapterId', 'title', 'order']
    }
  },
  {
    name: 'create_slide',
    description: 'Create a slide inside a lesson. You can pass a JSON string for sandboxConfigJson to render an interactive engine.',
    inputSchema: {
      type: 'object',
      properties: {
        lessonId: { type: 'string' },
        title: { type: 'string' },
        content: { type: 'string' },
        order: { type: 'number' },
        sandboxConfigJson: { type: 'string' }
      },
      required: ['lessonId', 'title', 'content', 'order']
    }
  }
];

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: TOOLS,
}));

// Authorization Helper
async function verifyCourseOwnership(courseId: string) {
  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (!course) throw new McpError(ErrorCode.InvalidParams, `Course ${courseId} not found`);
  if (course.authorId !== ADMIN_UUID) {
    throw new McpError(ErrorCode.InvalidRequest, `Unauthorized. You do not own course ${courseId}`);
  }
  return course;
}

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  try {
    switch (request.params.name) {
      case 'create_course': {
        const { title, description, price = 0, pricingType = 'FREE' } = request.params.arguments as any;
        const course = await prisma.course.create({
          data: {
            title,
            description,
            price,
            pricingType,
            authorId: ADMIN_UUID,
            status: 'DRAFT'
          }
        });
        return { content: [{ type: 'text', text: JSON.stringify(course, null, 2) }] };
      }
      case 'update_course': {
        const { courseId, ...updateData } = request.params.arguments as any;
        await verifyCourseOwnership(courseId);
        const course = await prisma.course.update({
          where: { id: courseId },
          data: updateData
        });
        return { content: [{ type: 'text', text: JSON.stringify(course, null, 2) }] };
      }
      case 'delete_course': {
        const { courseId } = request.params.arguments as any;
        await verifyCourseOwnership(courseId);
        await prisma.course.delete({ where: { id: courseId } });
        return { content: [{ type: 'text', text: `Course ${courseId} deleted successfully.` }] };
      }
      case 'create_chapter': {
        const { courseId, title, order } = request.params.arguments as any;
        await verifyCourseOwnership(courseId);
        const chapter = await prisma.chapter.create({
          data: { courseId, title, order }
        });
        return { content: [{ type: 'text', text: JSON.stringify(chapter, null, 2) }] };
      }
      case 'create_lesson': {
        const { chapterId, title, order } = request.params.arguments as any;
        const chapter = await prisma.chapter.findUnique({ where: { id: chapterId } });
        if (!chapter) throw new McpError(ErrorCode.InvalidParams, `Chapter not found`);
        await verifyCourseOwnership(chapter.courseId);
        
        const lesson = await prisma.lesson.create({
          data: { chapterId, title, order }
        });
        return { content: [{ type: 'text', text: JSON.stringify(lesson, null, 2) }] };
      }
      case 'create_slide': {
        const { lessonId, title, content, order, sandboxConfigJson } = request.params.arguments as any;
        const lesson = await prisma.lesson.findUnique({ 
          where: { id: lessonId },
          include: { chapter: true } 
        });
        if (!lesson) throw new McpError(ErrorCode.InvalidParams, `Lesson not found`);
        await verifyCourseOwnership(lesson.chapter.courseId);

        const slide = await prisma.slide.create({
          data: {
            lessonId,
            title,
            content,
            order,
            sandboxConfigJson: sandboxConfigJson || "{}"
          }
        });
        return { content: [{ type: 'text', text: JSON.stringify(slide, null, 2) }] };
      }
      default:
        throw new McpError(ErrorCode.MethodNotFound, `Unknown tool: ${request.params.name}`);
    }
  } catch (error: any) {
    if (error instanceof McpError) throw error;
    return {
      content: [{ type: 'text', text: `Error: ${error.message}` }],
      isError: true,
    };
  }
});

async function run() {
  // Verify Admin exists
  const admin = await prisma.instructor.findUnique({ where: { id: ADMIN_UUID } });
  if (!admin) {
    console.error(`CRITICAL ERROR: No Instructor found with ID ${ADMIN_UUID}`);
    process.exit(1);
  }
  
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('LearnIt Admin MCP server running on stdio');
}

run().catch((error) => {
  console.error('Server error:', error);
  process.exit(1);
});
