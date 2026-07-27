'use client';
import React, { useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css'; // Import KaTeX CSS globally for this component
import { useSandboxStore } from '@/store/sandboxStore';
import * as math from 'mathjs';
import { getTypography } from '@/config/typography';

interface MarkdownRendererProps {
  content: string;
  language?: string;
}

export default function MarkdownRenderer({ content, language }: MarkdownRendererProps) {
  const variables = useSandboxStore(state => state.variables);
  const config = getTypography(language);

  const markdownComponents = useMemo(() => ({
    h1: ({node, ...props}: any) => <h1 style={{ borderBottom: '1px solid #eaeaea', paddingBottom: '0.3em', marginTop: config.headingMarginTop, marginBottom: config.headingMarginBottom }} {...props} />,
    h2: ({node, ...props}: any) => <h2 style={{ marginTop: config.headingMarginTop, marginBottom: config.headingMarginBottom }} {...props} />,
    h3: ({node, ...props}: any) => <h3 style={{ marginTop: config.headingMarginTop, marginBottom: config.headingMarginBottom }} {...props} />,
    h4: ({node, ...props}: any) => <h4 style={{ marginTop: config.headingMarginTop, marginBottom: config.headingMarginBottom }} {...props} />,
    p: ({node, className, ...props}: any) => <p className={className} style={{ marginBottom: config.paragraphSpacing, lineHeight: config.lineHeight, wordSpacing: config.wordSpacing, letterSpacing: config.letterSpacing }} {...props} />,
  }), [config]);

  // Process live equations {{ expression }}
  const processedContent = useMemo(() => {
    return content.replace(/\{\{([\s\S]+?)\}\}/g, (match, expr) => {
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
  }, [content, variables]);

  const wrapperClass = `markdown-body ${language ? `lang-${language}` : ''}`;

  return (
    <div className={wrapperClass} style={{ 
      lineHeight: config.lineHeight, 
      fontSize: '1.1rem',
      color: 'var(--foreground)'
    }}>
      {config.hasDivider && (
        <style>{`
          .lang-${language} p { 
            position: relative; 
            padding-bottom: calc(${config.paragraphSpacing} / 2);
            text-decoration: underline;
            text-decoration-color: rgba(255, 255, 255, 0.1);
            text-decoration-thickness: 1px;
            text-underline-offset: 6px;
          }
          .lang-${language} p:not(:last-child)::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: ${config.dividerWidth || '50px'};
            height: 1px;
            background: ${config.dividerColor || 'rgba(255, 255, 255, 0.2)'};
            filter: blur(0.5px);
          }
        `}</style>
      )}
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={markdownComponents}
      >
        {processedContent}
      </ReactMarkdown>
    </div>
  );
}
