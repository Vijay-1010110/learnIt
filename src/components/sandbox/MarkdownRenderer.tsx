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

  // Compute state fingerprint to force re-animating dynamic blocks on state change
  const stateFingerprint = useMemo(() => {
    return Object.values(variables).map(v => `${v.id}:${v.value}`).join('|');
  }, [variables]);

  const markdownComponents = useMemo(() => ({
    h1: ({node, ...props}: any) => <h1 style={{ borderBottom: '1px solid #eaeaea', paddingBottom: '0.3em', marginTop: config.headingMarginTop, marginBottom: config.headingMarginBottom }} {...props} />,
    h2: ({node, ...props}: any) => <h2 style={{ marginTop: config.headingMarginTop, marginBottom: config.headingMarginBottom }} {...props} />,
    h3: ({node, ...props}: any) => <h3 style={{ marginTop: config.headingMarginTop, marginBottom: config.headingMarginBottom }} {...props} />,
    h4: ({node, ...props}: any) => <h4 style={{ marginTop: config.headingMarginTop, marginBottom: config.headingMarginBottom }} {...props} />,
    p: ({node, className, ...props}: any) => <p className={className} style={{ marginBottom: config.paragraphSpacing, lineHeight: config.lineHeight, wordSpacing: config.wordSpacing, letterSpacing: config.letterSpacing }} {...props} />,
    blockquote: ({node, children, ...props}: any) => (
      <blockquote
        key={stateFingerprint}
        className="dynamic-step-card"
        style={{
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.16) 0%, rgba(217, 119, 6, 0.08) 100%)',
          borderLeft: '4px solid #f59e0b',
          borderRadius: '0 12px 12px 0',
          padding: '1.25rem 1.25rem 1rem 1.25rem',
          margin: '1.25rem 0',
          boxShadow: '0 4px 20px rgba(245, 158, 11, 0.2), inset 0 0 15px rgba(245, 158, 11, 0.08)',
          position: 'relative',
          animation: 'dynamicStepPulse 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
          color: 'var(--foreground)'
        }}
        {...props}
      >
        <div>{children}</div>
      </blockquote>
    ),
  }), [config, stateFingerprint]);

  // Process live equations {{ expression }} and conditional blocks [[if expr]] ... [[/if]]
  const processedContent = useMemo(() => {
    const scope: Record<string, any> = {};
    Object.values(variables).forEach(v => { scope[v.id] = v.value; });

    // 1. Process conditional blocks [[if expr]] ... [[else if expr]] ... [[else]] ... [[/if]]
    const evaluateCondition = (expr: string) => {
      try {
        return Boolean(math.evaluate(expr, scope));
      } catch (e) {
        return false;
      }
    };

    const formatAsBlockquote = (rawText: string): string => {
      const trimmed = rawText.trim();
      if (!trimmed) return '';
      // Strip any existing leading '>' and optional space from lines
      const cleanLines = trimmed.split('\n').map(line => line.trim().replace(/^>\s?/, ''));
      // Re-prefix non-empty lines with '> ' and empty lines with '>'
      const formattedLines = cleanLines.map(l => (l ? `> ${l}` : '>'));
      return '\n\n' + formattedLines.join('\n') + '\n\n';
    };

    const processConditionals = (text: string): string => {
      const ifRegex = /\[\[if\s+([\s\S]+?)\]\]([\s\S]*?)\[\[\/if\]\]/g;
      return text.replace(ifRegex, (match, condition, body) => {
        const parts = body.split(/\[\[else(?:\s+if\s+([\s\S]+?))?\]\]/);
        
        if (evaluateCondition(condition)) {
          return formatAsBlockquote(parts[0]);
        }

        for (let i = 1; i < parts.length; i += 2) {
          const branchCond = parts[i];
          const branchContent = parts[i + 1] || '';

          if (branchCond === undefined) {
            // [[else]] branch
            return formatAsBlockquote(branchContent);
          } else if (evaluateCondition(branchCond)) {
            return formatAsBlockquote(branchContent);
          }
        }

        return '';
      });
    };

    let text = processConditionals(content);

    // 2. Process live equations {{ expression }}
    text = text.replace(/\{\{([\s\S]+?)\}\}/g, (match, expr) => {
      try {
        const result = math.evaluate(expr, scope);
        if (typeof result === 'number') {
          return Number.isInteger(result) ? result.toString() : result.toFixed(2);
        }
        return String(result);
      } catch (e) {
        return match;
      }
    });

    return text;
  }, [content, variables]);

  const wrapperClass = `markdown-body ${language ? `lang-${language}` : ''}`;

  return (
    <div className={wrapperClass} style={{ 
      lineHeight: config.lineHeight, 
      fontSize: '1.1rem',
      color: 'var(--foreground)'
    }}>
      <style>{`
        .markdown-body > *:first-child {
          margin-top: 0 !important;
        }

        @keyframes dynamicStepPulse {
          0% {
            box-shadow: 0 0 0px rgba(245, 158, 11, 0), inset 0 0 0px rgba(245, 158, 11, 0);
            border-left-color: #fbbf24;
            transform: scale(0.98);
            opacity: 0.8;
          }
          40% {
            box-shadow: 0 0 35px rgba(245, 158, 11, 0.6), inset 0 0 20px rgba(245, 158, 11, 0.25);
            border-left-color: #f59e0b;
            transform: scale(1.015);
            opacity: 1;
          }
          100% {
            box-shadow: 0 4px 20px rgba(245, 158, 11, 0.2), inset 0 0 15px rgba(245, 158, 11, 0.08);
            border-left-color: #f59e0b;
            transform: scale(1);
            opacity: 1;
          }
        }

        .markdown-body .math-display,
        .markdown-body .katex-display {
          display: block !important;
          background-color: rgba(0, 0, 0, 0.25) !important;
          border: none !important;
          border-radius: 8px !important;
          padding: 0.5rem 1rem !important;
          margin: 1rem 0 !important;
          width: max-content !important;
          max-width: 100% !important;
          overflow-x: auto !important;
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
          text-align: left !important;
        }

        .markdown-body .math-display::-webkit-scrollbar,
        .markdown-body .katex-display::-webkit-scrollbar {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }
        
        [data-theme='light'] .markdown-body .math-display,
        [data-theme='light'] .markdown-body .katex-display {
          background-color: rgba(0, 0, 0, 0.04) !important;
        }

        ${config.hasDivider ? `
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
        ` : ''}
      `}</style>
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

