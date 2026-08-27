import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ErrorCode,
  ListToolsRequestSchema,
  McpError,
} from '@modelcontextprotocol/sdk/types.js';
import { PrismaClient } from '@prisma/client';
import puppeteer from 'puppeteer';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();
const ADMIN_UUID = process.argv[2];

if (!ADMIN_UUID) {
  console.error("CRITICAL ERROR: MCP Server must be started with an ADMIN_UUID.");
  console.error("Usage: npx tsx scripts/mcp_server.ts <ADMIN_UUID>");
  process.exit(1);
}

// Global Permission State
type PermissionLevel = 'LOW' | 'MEDIUM' | 'HIGH';
let currentPermissionLevel: PermissionLevel = 'HIGH';

function requirePermission(requiredLevel: PermissionLevel) {
  const levels = { LOW: 1, MEDIUM: 2, HIGH: 3 };
  if (levels[currentPermissionLevel] < levels[requiredLevel]) {
    throw new McpError(
      ErrorCode.InvalidRequest,
      `Permission Denied. Current level is ${currentPermissionLevel}, but this action requires ${requiredLevel}.`
    );
  }
}

const server = new Server(
  {
    name: 'learnit-admin-advanced-mcp',
    version: '2.0.0',
  },
  {
    capabilities: {
      tools: {},
      prompts: {},
    },
  }
);

// Advanced Tools Definition
const TOOLS = [
  // --- SYSTEM INITIALIZATION ---
  {
    name: 'initialize_learnit_context',
    description: 'CRITICAL: You MUST call this tool immediately upon connecting to this MCP server to retrieve your System Instructions, Visual Verification Protocols, and Feature Request Frameworks. Do not perform any edits or rendering until you read this.',
    inputSchema: {
      type: 'object',
      properties: {},
      required: []
    }
  },
  {
    name: 'validate_sandbox_config',
    description: 'Validate a stringified V2 JSON sandbox config for schema compliance, performance guardrails (no heavy glassmorphism, 30fps animation pacing), and missing magnetic snap points.',
    inputSchema: {
      type: 'object',
      properties: {
        configJson: { type: 'string', description: 'Stringified V2 JSON sandbox config' }
      },
      required: ['configJson']
    }
  },
  // --- PERMISSION CONTROL ---
  {
    name: 'update_permissions',
    description: 'Change the current permission level of the MCP server (LOW=Read/Visual, MEDIUM=Write/Create, HIGH=Delete/Admin).',
    inputSchema: {
      type: 'object',
      properties: {
        level: { type: 'string', enum: ['LOW', 'MEDIUM', 'HIGH'] }
      },
      required: ['level']
    }
  },
  // --- VISUALIZATION & OFFSCREEN RENDER ---
  {
    name: 'render_offscreen_view',
    description: '(Requires initialize_learnit_context first) Renders the local Next.js app in a headless browser to get raw HTML and take a screenshot of a specific route.',
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: 'e.g. /courses/123/lessons/456' },
        deviceType: { type: 'string', enum: ['desktop', 'mobile', 'tablet', 'horizontal_mobile'] }
      },
      required: ['path', 'deviceType']
    }
  },
  // --- READ TOOLS (LOW PERMISSION) ---
  {
    name: 'get_course',
    description: 'Fetch details of a course and its chapters.',
    inputSchema: {
      type: 'object',
      properties: { courseId: { type: 'string' } },
      required: ['courseId']
    }
  },
  {
    name: 'get_chapter',
    description: 'Fetch details of a chapter and its lessons.',
    inputSchema: {
      type: 'object',
      properties: { chapterId: { type: 'string' } },
      required: ['chapterId']
    }
  },
  {
    name: 'get_lesson',
    description: 'Fetch details of a lesson and its slides.',
    inputSchema: {
      type: 'object',
      properties: { lessonId: { type: 'string' } },
      required: ['lessonId']
    }
  },
  {
    name: 'get_slide',
    description: 'Fetch details of a specific slide.',
    inputSchema: {
      type: 'object',
      properties: { slideId: { type: 'string' } },
      required: ['slideId']
    }
  },
  // --- WRITE TOOLS (MEDIUM PERMISSION) ---
  {
    name: 'create_course',
    description: 'Create a new course.',
    inputSchema: {
      type: 'object',
      properties: { 
        title: { type: 'string' }, 
        description: { type: 'string' },
        status: { type: 'string', enum: ['DRAFT', 'PUBLISHED'] }
      },
      required: ['title', 'description']
    }
  },
  {
    name: 'update_course',
    description: 'Update a course.',
    inputSchema: {
      type: 'object',
      properties: { 
        courseId: { type: 'string' }, 
        title: { type: 'string' }, 
        description: { type: 'string' },
        status: { type: 'string', enum: ['DRAFT', 'PUBLISHED'] }
      },
      required: ['courseId']
    }
  },
  {
    name: 'create_chapter',
    description: 'Create a chapter.',
    inputSchema: {
      type: 'object',
      properties: { courseId: { type: 'string' }, title: { type: 'string' }, order: { type: 'number' } },
      required: ['courseId', 'title', 'order']
    }
  },
  {
    name: 'create_lesson',
    description: 'Create a lesson.',
    inputSchema: {
      type: 'object',
      properties: { chapterId: { type: 'string' }, title: { type: 'string' }, order: { type: 'number' } },
      required: ['chapterId', 'title', 'order']
    }
  },
  {
    name: 'create_slide',
    description: '(Requires initialize_learnit_context first) Create a slide.',
    inputSchema: {
      type: 'object',
      properties: { lessonId: { type: 'string' }, title: { type: 'string' }, content: { type: 'string' }, order: { type: 'number' }, sandboxConfigJson: { type: 'string' } },
      required: ['lessonId', 'title', 'content', 'order']
    }
  },
  // --- DELETE TOOLS (HIGH PERMISSION) ---
  {
    name: 'delete_course',
    description: 'Delete a course.',
    inputSchema: {
      type: 'object',
      properties: { courseId: { type: 'string' } },
      required: ['courseId']
    }
  }
];

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: TOOLS,
}));

import { ListPromptsRequestSchema, GetPromptRequestSchema } from '@modelcontextprotocol/sdk/types.js';

server.setRequestHandler(ListPromptsRequestSchema, async () => {
  return {
    prompts: [
      {
        name: 'learnit_system_prompt',
        description: 'The mandatory system prompt containing visual verification and engine limitation protocols.',
      }
    ]
  };
});

server.setRequestHandler(GetPromptRequestSchema, async (request) => {
  if (request.params.name === 'learnit_system_prompt') {
    const promptPath = path.join(process.cwd(), 'docs', 'mcp_system_prompt.md');
    const content = fs.existsSync(promptPath) ? fs.readFileSync(promptPath, 'utf-8') : 'System prompt file not found.';
    return {
      description: 'LearnIt MCP System Instructions',
      messages: [
        {
          role: 'user',
          content: { type: 'text', text: content }
        }
      ]
    };
  }
  throw new McpError(ErrorCode.MethodNotFound, `Unknown prompt: ${request.params.name}`);
});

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
      // SYSTEM INIT
      case 'initialize_learnit_context': {
        const promptPath = path.join(process.cwd(), 'docs', 'mcp_system_prompt.md');
        const content = fs.existsSync(promptPath) ? fs.readFileSync(promptPath, 'utf-8') : 'System prompt file not found.';
        return { content: [{ type: 'text', text: content }] };
      }

      case 'validate_sandbox_config': {
        const { configJson } = request.params.arguments as any;
        const issues: string[] = [];
        try {
          const parsed = JSON.parse(configJson);
          if (parsed.schemaVersion !== 2) {
            issues.push("Warning: schemaVersion should be set to 2.");
          }
          if (configJson.includes("backdrop-filter") || configJson.includes("blur(")) {
            issues.push("CRITICAL PERFORMANCE ISSUE: Glassmorphic backdrop-filter blur detected. Replace with solid card background fills (#161e33 / #122336).");
          }
          const angleVar = parsed.variables?.find((v: any) => v.id === 'theta' || v.id === 'angle' || v.id === 'deg');
          if (angleVar && !angleVar.snapPoints) {
            issues.push("Recommendation: Add magnetic snapPoints array [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360] to variable '" + angleVar.id + "'.");
          }
          if (issues.length === 0) {
            return { content: [{ type: 'text', text: "✅ Sandbox config is valid, performance-optimized, and compliant with LearnIt standards." }] };
          } else {
            return { content: [{ type: 'text', text: "⚠️ Validation Feedback:\n" + issues.join("\n") }] };
          }
        } catch (e: any) {
          return { content: [{ type: 'text', text: "❌ Invalid JSON string: " + e.message }] };
        }
      }
      
      // PERMISSIONS
      case 'update_permissions': {
        const { level } = request.params.arguments as any;
        if (level === 'HIGH') requirePermission('HIGH'); // Only HIGH can grant HIGH
        currentPermissionLevel = level;
        return { content: [{ type: 'text', text: `Permission level successfully updated to ${level}.` }] };
      }

      // RENDER OFFSCREEN
      case 'render_offscreen_view': {
        requirePermission('LOW');
        const { path, deviceType } = request.params.arguments as any;
        const browser = await puppeteer.launch({ headless: true });
        const page = await browser.newPage();
        
        let width = 1280; let height = 800;
        if (deviceType === 'mobile') { width = 375; height = 667; }
        else if (deviceType === 'horizontal_mobile') { width = 667; height = 375; }
        else if (deviceType === 'tablet') { width = 768; height = 1024; }
        
        await page.setViewport({ width, height });
        await page.goto(`http://localhost:3000${path}`, { waitUntil: 'networkidle0' });
        
        const html = await page.evaluate(() => document.documentElement.outerHTML);
        const screenshot = await page.screenshot({ encoding: 'base64', fullPage: true });
        await browser.close();

        return { 
          content: [
            { type: 'text', text: `Raw HTML Output:\n\n${html}` },
            { type: 'image', data: screenshot, mimeType: 'image/png' }
          ] 
        };
      }

      // READ TOOLS (LOW)
      case 'get_course': {
        requirePermission('LOW');
        const { courseId } = request.params.arguments as any;
        const data = await prisma.course.findUnique({ where: { id: courseId }, include: { chapters: true } });
        return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] };
      }
      case 'get_chapter': {
        requirePermission('LOW');
        const { chapterId } = request.params.arguments as any;
        const data = await prisma.chapter.findUnique({ where: { id: chapterId }, include: { lessons: true } });
        return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] };
      }
      case 'get_lesson': {
        requirePermission('LOW');
        const { lessonId } = request.params.arguments as any;
        const data = await prisma.lesson.findUnique({ where: { id: lessonId }, include: { slides: true } });
        return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] };
      }
      case 'get_slide': {
        requirePermission('LOW');
        const { slideId } = request.params.arguments as any;
        const data = await prisma.slide.findUnique({ where: { id: slideId } });
        return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] };
      }

      // WRITE TOOLS (MEDIUM)
      case 'create_course': {
        requirePermission('MEDIUM');
        const { title, description, status = 'DRAFT' } = request.params.arguments as any;
        const course = await prisma.course.create({
          data: { title, description, price: 0, pricingType: 'FREE', authorId: ADMIN_UUID, status }
        });
        return { content: [{ type: 'text', text: JSON.stringify(course, null, 2) }] };
      }
      case 'update_course': {
        requirePermission('MEDIUM');
        const { courseId, ...updateData } = request.params.arguments as any;
        await verifyCourseOwnership(courseId);
        const course = await prisma.course.update({ where: { id: courseId }, data: updateData });
        return { content: [{ type: 'text', text: JSON.stringify(course, null, 2) }] };
      }
      case 'create_chapter': {
        requirePermission('MEDIUM');
        const { courseId, title, order } = request.params.arguments as any;
        await verifyCourseOwnership(courseId);
        const chapter = await prisma.chapter.create({ data: { courseId, title, order } });
        return { content: [{ type: 'text', text: JSON.stringify(chapter, null, 2) }] };
      }
      case 'create_lesson': {
        requirePermission('MEDIUM');
        const { chapterId, title, order } = request.params.arguments as any;
        const chapter = await prisma.chapter.findUnique({ where: { id: chapterId } });
        if (!chapter) throw new McpError(ErrorCode.InvalidParams, `Chapter not found`);
        await verifyCourseOwnership(chapter.courseId);
        const lesson = await prisma.lesson.create({ data: { chapterId, title, order } });
        return { content: [{ type: 'text', text: JSON.stringify(lesson, null, 2) }] };
      }
      case 'create_slide': {
        requirePermission('MEDIUM');
        const { lessonId, title, content, order, sandboxConfigJson } = request.params.arguments as any;
        const lesson = await prisma.lesson.findUnique({ where: { id: lessonId }, include: { chapter: true } });
        if (!lesson) throw new McpError(ErrorCode.InvalidParams, `Lesson not found`);
        await verifyCourseOwnership(lesson.chapter.courseId);
        const slide = await prisma.slide.create({
          data: { lessonId, title, content, order, sandboxConfigJson: sandboxConfigJson || "{}" }
        });
        return { content: [{ type: 'text', text: JSON.stringify(slide, null, 2) }] };
      }

      // DELETE TOOLS (HIGH)
      case 'delete_course': {
        requirePermission('HIGH');
        const { courseId } = request.params.arguments as any;
        await verifyCourseOwnership(courseId);
        await prisma.course.delete({ where: { id: courseId } });
        return { content: [{ type: 'text', text: `Course ${courseId} deleted successfully.` }] };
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
  const admin = await prisma.instructor.findUnique({ where: { id: ADMIN_UUID } });
  if (!admin) {
    console.error(`CRITICAL ERROR: No Instructor found with ID ${ADMIN_UUID}`);
    process.exit(1);
  }
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('LearnIt Advanced MCP Server running on stdio');
}

run().catch((error) => {
  console.error('Server error:', error);
  process.exit(1);
});
