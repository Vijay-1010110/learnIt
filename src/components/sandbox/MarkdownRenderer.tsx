'use client';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css'; // Import KaTeX CSS globally for this component

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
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
        {content}
      </ReactMarkdown>
    </div>
  );
}
