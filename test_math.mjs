import React from 'react';
import { renderToString } from 'react-dom/server';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const md1 = `
$$ 2x + 4 = 10 $$
`;

const md2 = `
$$
2x + 4 = 10
$$
`;

console.log("Format 1:");
console.log(renderToString(React.createElement(ReactMarkdown, { remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }, md1)));

console.log("\nFormat 2:");
console.log(renderToString(React.createElement(ReactMarkdown, { remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }, md2)));
