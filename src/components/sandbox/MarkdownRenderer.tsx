'use client';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css'; // Import KaTeX CSS globally for this component
import { useSandboxStore } from '@/store/sandboxStore';
import * as math from 'mathjs';

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const variables = useSandboxStore(state => state.variables);

  // Process live equations {{ expression }}
  const processedContent = content.replace(/\{\{([\s\S]+?)\}\}/g, (match, expr) => {
    try {
      const scope: Record<string, number> = {};
      Object.values(variables).forEach(v => { scope[v.id] = Number(v.value); });
      const result = math.evaluate(expr, scope);
      
      if (typeof result === 'number') {
        return Number.isInteger(result) ? result.toString() : result.toFixed(2);
      }
      return String(result);
    } catch (e) {
      return match; // If math evaluation fails, just render the original string
    }
  });

  return (
    <div className="markdown-body" style={{ 
      lineHeight: 1.6, 
      fontSize: '1.1rem',
      color: 'var(--foreground)'
    }}>
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          h1: ({node, ...props}) => <h1 style={{ borderBottom: '1px solid #eaeaea', paddingBottom: '0.3em' }} {...props} />,
          h2: ({node, ...props}) => <h2 style={{ marginTop: '2em' }} {...props} />,
          p: ({node, ...props}) => <p style={{ marginBottom: '1em' }} {...props} />,
        }}
      >
        {processedContent}
      </ReactMarkdown>
    </div>
  );
}
