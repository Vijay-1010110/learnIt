'use client';
import { useSandboxStore } from '@/store/sandboxStore';
import * as math from 'mathjs';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import styles from './ExpressionSandbox.module.css';

export default function ExpressionSandbox({ config }: { config: any }) {
  const variables = useSandboxStore(state => state.variables);
  
  if (!config.expressions || config.expressions.length === 0) {
    return <div className="card">No expressions defined in configuration.</div>;
  }

  return (
    <div className={styles.expressionContainer}>
      {config.expressions.map((exprConfig: any) => {
        
        // Replace {{varId}} with the live variable value
        const processedLatex = exprConfig.latex.replace(/\{\{([\s\S]+?)\}\}/g, (match: string, expr: string) => {
          try {
            const scope: Record<string, number> = {};
            Object.values(variables).forEach(v => { scope[v.id] = Number(v.value); });
            const result = math.evaluate(expr, scope);
            
            if (typeof result === 'number') {
              if (!isFinite(result)) return '\\color{red}{\\text{Undefined (Divide by 0)}}';
              return Number.isInteger(result) ? result.toString() : result.toFixed(2);
            }
            return String(result);
          } catch (e) {
            return match;
          }
        });

        // Wrap the processed LaTeX in display math blocks for KaTeX
        const mathMarkdown = `$$${processedLatex}$$`;
        
        let sizeClass = styles.sizeNormal;
        if (exprConfig.size === 'large') sizeClass = styles.sizeLarge;
        if (exprConfig.size === 'huge') sizeClass = styles.sizeHuge;

        return (
          <div key={exprConfig.id} className={`${styles.expressionBox} ${sizeClass}`}>
            <ReactMarkdown
              remarkPlugins={[remarkMath]}
              rehypePlugins={[rehypeKatex]}
            >
              {mathMarkdown}
            </ReactMarkdown>
          </div>
        );
      })}
    </div>
  );
}
