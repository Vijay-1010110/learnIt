'use client';
import { useEffect, useRef, useMemo } from 'react';
import * as d3 from 'd3';
import { gsap } from 'gsap';
import * as math from 'mathjs';
import { useSandboxStore } from '@/store/sandboxStore';

export default function MathGraph2D() {
  const svgRef = useRef<SVGSVGElement>(null);
  
  // Read state from the store
  const variables = useSandboxStore((state) => state.variables);
  const functions = useSandboxStore((state) => state.functions);
  const regions = useSandboxStore((state) => state.regions);
  const points = useSandboxStore((state) => state.points);
  const domain = useSandboxStore((state) => state.domain);
  const showGrid = useSandboxStore((state) => state.showGrid);
  const transformMatrix = useSandboxStore((state) => state.transformMatrix);
  const highlights = useSandboxStore((state) => state.highlights) || [];
  const texts = useSandboxStore((state) => state.texts) || [];

  // We memoize the X-values based on the domain so we don't recalculate the array layout constantly
  const xValues = useMemo(() => {
    return d3.range(domain[0], domain[1] + 0.1, (domain[1] - domain[0]) / 200);
  }, [domain]);

  // Keep a ref to the latest variables so the D3 closure can read fresh values
  const variablesRef = useRef(variables);
  useEffect(() => {
    variablesRef.current = variables;
  }, [variables]);

  useEffect(() => {
    if (!svgRef.current) return;
    
    const width = 600;
    const height = 400;
    const margin = { top: 30, right: 30, bottom: 30, left: 30 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const svg = d3.select(svgRef.current)
      .attr('width', '100%')
      .attr('height', '100%')
      .attr('viewBox', `0 0 ${width} ${height}`);

    svg.selectAll('*').remove();

    const g = svg.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Dynamic scales
    const xScale = d3.scaleLinear()
      .domain(domain)
      .range([0, innerWidth]);
      
    // For Y-scale, we'll use a fixed domain for now, or we could calculate the max Y. Let's use [-10, 10]
    const yScale = d3.scaleLinear()
      .domain([-10, 10]) 
      .range([innerHeight, 0]);

    // Axes (hide default tick numbers)
    const xAxis = d3.axisBottom(xScale).tickFormat(() => "");
    const yAxis = d3.axisLeft(yScale).tickFormat(() => "");

    g.append('g')
      .attr('transform', `translate(0, ${yScale(0)})`)
      .call(xAxis)
      .attr('color', 'var(--text-secondary)');
      
    g.append('g')
      .attr('transform', `translate(${xScale(0)}, 0)`)
      .call(yAxis)
      .attr('color', 'var(--text-secondary)');

    const lineGen = d3.line<[number, number]>()
      .x((d) => xScale(d[0]))
      .y((d) => yScale(d[1]))
      .curve(d3.curveNatural);
      
    const areaGen = d3.area<{ x: number, y0: number, y1: number }>()
      .x(d => xScale(d.x))
      .y0(d => yScale(d.y0))
      .y1(d => yScale(d.y1))
      .curve(d3.curveNatural);

    // Pre-compile Math.js expressions for performance
    const compiledFuncs: Record<string, math.EvalFunction> = {};
    functions.forEach(f => {
      try { compiledFuncs[f.id] = math.compile(f.expr); } catch (e) {}
    });

    const compiledPointsX: Record<string, math.EvalFunction> = {};
    const compiledPointsY: Record<string, math.EvalFunction> = {};
    points.forEach(p => {
      try { compiledPointsX[p.id] = math.compile(p.xExpr); } catch (e) {}
      try { compiledPointsY[p.id] = math.compile(p.yExpr); } catch (e) {}
    });

    // Pre-compile Matrix
      const compiledMatrix: math.EvalFunction[] = [];
      if (transformMatrix) {
        transformMatrix.forEach(expr => {
          try { compiledMatrix.push(math.compile(expr)); } catch(e) {}
        });
      }

      // --- Generate Data Function ---
      const calculateGraphData = () => {
        let matrixVals: [number, number, number, number] | null = null;
        if (compiledMatrix.length === 4) {
          const scope: any = {};
          Object.values(variablesRef.current).forEach(v => scope[v.id] = v.value);
          matrixVals = [
            compiledMatrix[0].evaluate(scope),
            compiledMatrix[1].evaluate(scope),
            compiledMatrix[2].evaluate(scope),
            compiledMatrix[3].evaluate(scope)
          ];
        }

        const functionData: Record<string, [number, number][]> = {};
        const rawYArrays: Record<string, number[]> = {};

        // Initialize arrays
        functions.forEach(f => {
          rawYArrays[f.id] = new Array(xValues.length);
          functionData[f.id] = new Array(xValues.length);
        });

        // Evaluate per-point to avoid Math.js matrix dimension errors
        xValues.forEach((x, i) => {
          const scope: any = { x };
          Object.values(variablesRef.current).forEach(v => scope[v.id] = v.value);

          functions.forEach(f => {
            try {
              const y = compiledFuncs[f.id] ? compiledFuncs[f.id].evaluate(scope) : 0;
              rawYArrays[f.id][i] = y;
              
              let finalX = x;
              let finalY = y;
              if (matrixVals) {
                finalX = matrixVals[0]*x + matrixVals[2]*y;
                finalY = matrixVals[1]*x + matrixVals[3]*y;
              }
              
              functionData[f.id][i] = [finalX, finalY];
              scope[f.id] = y; // Inject result into scope for composite functions!
            } catch (e) {
              rawYArrays[f.id][i] = 0;
              functionData[f.id][i] = [x, 0];
              scope[f.id] = 0;
            }
          });
        });

        // Format Region Data (Regions don't currently shear perfectly on the X-axis due to d3.area constraints)
        const regionData: Record<string, {x: number, y0: number, y1: number}[]> = {};
        regions.forEach(r => {
          const topY = rawYArrays[r.topFunctionId] || xValues.map(() => 0);
          const botY = rawYArrays[r.bottomFunctionId] || xValues.map(() => 0);
          regionData[r.id] = xValues.map((x, i) => ({ x, y0: botY[i], y1: topY[i] }));
        });

        // Calculate Points
        const pointData: Record<string, {x: number, y: number, label?: string, xLabel?: string, yLabel?: string, color?: string, showGuides?: boolean}> = {};
        const pointScope: any = {};
        Object.values(variablesRef.current).forEach(v => pointScope[v.id] = v.value);

        points.forEach(p => {
          try {
            const px = compiledPointsX[p.id] ? compiledPointsX[p.id].evaluate(pointScope) : 0;
            const py = compiledPointsY[p.id] ? compiledPointsY[p.id].evaluate(pointScope) : 0;
            
            let finalX = px;
            let finalY = py;
            if (matrixVals) {
              finalX = matrixVals[0]*px + matrixVals[2]*py;
              finalY = matrixVals[1]*px + matrixVals[3]*py;
            }

            pointData[p.id] = { 
              x: finalX, 
              y: finalY,
              label: p.label,
              xLabel: p.xLabel,
              yLabel: p.yLabel,
              color: p.color,
              showGuides: p.showGuides
            };
          } catch (e) {}
        });

        // Calculate Grid Lines
        const gridData: {id: string, x1: number, y1: number, x2: number, y2: number, isAxis: boolean}[] = [];
        if (showGrid) {
          // Vertical lines (drawn far outside the view domain so they appear infinite when sheared)
          for (let i = -50; i <= 50; i++) {
            let x1 = i, y1 = -50, x2 = i, y2 = 50;
            if (matrixVals) {
              x1 = matrixVals[0]*i + matrixVals[2]*(-50);
              y1 = matrixVals[1]*i + matrixVals[3]*(-50);
              x2 = matrixVals[0]*i + matrixVals[2]*(50);
              y2 = matrixVals[1]*i + matrixVals[3]*(50);
            }
            gridData.push({ id: `v${i}`, x1, y1, x2, y2, isAxis: i === 0 });
          }
          // Horizontal lines (drawn far outside the view domain so they appear infinite when sheared)
          for (let j = -50; j <= 50; j++) {
            let x1 = -50, y1 = j, x2 = 50, y2 = j;
            if (matrixVals) {
              x1 = matrixVals[0]*(-50) + matrixVals[2]*j;
              y1 = matrixVals[1]*(-50) + matrixVals[3]*j;
              x2 = matrixVals[0]*(50) + matrixVals[2]*j;
              y2 = matrixVals[1]*(50) + matrixVals[3]*j;
            }
            gridData.push({ id: `h${j}`, x1, y1, x2, y2, isAxis: j === 0 });
          }
        }

        // Calculate Highlights (polygons to support shearing)
        const highlightData: Record<string, [number, number][]> = {};
        highlights.forEach(h => {
            const corners = [
                [h.xDomain[0], h.yDomain[0]],
                [h.xDomain[1], h.yDomain[0]],
                [h.xDomain[1], h.yDomain[1]],
                [h.xDomain[0], h.yDomain[1]],
                [h.xDomain[0], h.yDomain[0]] // close path
            ];
            highlightData[h.id] = corners.map(c => {
                let finalX = c[0]; let finalY = c[1];
                if (matrixVals) {
                    finalX = matrixVals[0]*c[0] + matrixVals[2]*c[1];
                    finalY = matrixVals[1]*c[0] + matrixVals[3]*c[1];
                }
                return [finalX, finalY] as [number, number];
            });
        });

        // Calculate Texts
        const textData: Record<string, {x: number, y: number, evaluatedText: string, color?: string}> = {};
        texts.forEach(t => {
            const evaluatedText = t.text.replace(/\{\{([\s\S]+?)\}\}/g, (match, expr) => {
                try {
                    const result = math.evaluate(expr, pointScope);
                    if (typeof result === 'number') {
                        return Number.isInteger(result) ? result.toString() : result.toFixed(2);
                    }
                    return String(result);
                } catch(e) { return match; }
            });
            
            let finalX = t.x; let finalY = t.y;
            if (matrixVals) {
               finalX = matrixVals[0]*t.x + matrixVals[2]*t.y;
               finalY = matrixVals[1]*t.x + matrixVals[3]*t.y;
            }
            textData[t.id] = { x: finalX, y: finalY, evaluatedText, color: t.color };
        });

        return { functionData, regionData, pointData, gridData, highlightData, textData };
      };

    // --- Initial Render ---
    const initialData = calculateGraphData();
    
    // Draw Grid Lines (underneath everything)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const gridElements: Record<string, d3.Selection<SVGLineElement, any, null, undefined>> = {};
    if (showGrid) {
      initialData.gridData.forEach(line => {
        gridElements[line.id] = g.append('line')
          .attr('stroke', line.isAxis ? 'var(--axis-line)' : 'var(--grid-line)')
          .attr('stroke-width', line.isAxis ? 2 : 1)
          .attr('x1', xScale(line.x1)).attr('y1', yScale(line.y1))
          .attr('x2', xScale(line.x2)).attr('y2', yScale(line.y2));
      });
    }

    // Draw Highlights (below regions)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const highlightPaths: Record<string, d3.Selection<SVGPathElement, any, null, undefined>> = {};
    highlights.forEach(h => {
      highlightPaths[h.id] = g.append('path')
        .datum(initialData.highlightData[h.id])
        .attr('fill', h.color || 'rgba(255, 255, 0, 0.2)')
        .attr('stroke', 'none')
        .attr('d', lineGen);
    });

    // Draw Regions first (so they sit behind the lines)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const regionPaths: Record<string, d3.Selection<SVGPathElement, any, null, undefined>> = {};
    regions.forEach(r => {
      regionPaths[r.id] = g.append('path')
        .datum(initialData.regionData[r.id])
        .attr('fill', r.fill || 'rgba(0, 112, 243, 0.2)')
        .attr('d', areaGen);
    });

    // Draw Functions
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const functionPaths: Record<string, d3.Selection<SVGPathElement, any, null, undefined>> = {};
    functions.forEach(f => {
      functionPaths[f.id] = g.append('path')
        .datum(initialData.functionData[f.id])
        .attr('fill', 'none')
        .attr('stroke', f.color || 'var(--primary-color)')
        .attr('stroke-width', 3)
        .attr('stroke-linecap', 'round')
        .attr('d', lineGen);
    });

    // Draw Guides and Axis Labels
    const guidePaths: Record<string, d3.Selection<SVGLineElement, unknown, null, undefined>[]> = {};
    const axisLabels: Record<string, d3.Selection<SVGTextElement, unknown, null, undefined>[]> = {};

    points.forEach(p => {
      if (p.showGuides) {
        const data = initialData.pointData[p.id];
        if (!data) return;
        guidePaths[p.id] = [
          g.append('line').attr('stroke', 'var(--text-secondary)').attr('stroke-dasharray', '4')
            .attr('x1', xScale(data.x)).attr('y1', yScale(0))
            .attr('x2', xScale(data.x)).attr('y2', yScale(data.y)),
          g.append('line').attr('stroke', 'var(--text-secondary)').attr('stroke-dasharray', '4')
            .attr('x1', xScale(0)).attr('y1', yScale(data.y))
            .attr('x2', xScale(data.x)).attr('y2', yScale(data.y))
        ];

        const labels: d3.Selection<SVGTextElement, unknown, null, undefined>[] = [];
        if (data.xLabel) {
          labels.push(g.append('text')
            .attr('x', xScale(data.x))
            .attr('y', yScale(0) + 20)
            .attr('text-anchor', 'middle')
            .attr('fill', 'var(--text-primary)')
            .style('font-size', '16px')
            .style('font-family', 'KaTeX_Math, serif')
            .text(data.xLabel));
        }
        if (data.yLabel) {
          labels.push(g.append('text')
            .attr('x', xScale(0) - 10)
            .attr('y', yScale(data.y) + 5)
            .attr('text-anchor', 'end')
            .attr('fill', 'var(--text-primary)')
            .style('font-size', '16px')
            .style('font-family', 'KaTeX_Math, serif')
            .text(data.yLabel));
        }
        axisLabels[p.id] = labels;
      }
    });

    // Draw Points
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const pointCircles: Record<string, d3.Selection<SVGCircleElement, any, null, undefined>> = {};
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const pointLabels: Record<string, d3.Selection<SVGTextElement, any, null, undefined>> = {};
    
    points.forEach(p => {
      const data = initialData.pointData[p.id];
      if (!data) return;

      pointCircles[p.id] = g.append('circle')
        .attr('cx', xScale(data.x))
        .attr('cy', yScale(data.y))
        .attr('r', 6)
        .attr('fill', data.color || 'var(--primary-color)');

      if (data.label) {
        pointLabels[p.id] = g.append('text')
          .attr('x', xScale(data.x) + 10)
          .attr('y', yScale(data.y) - 10)
          .attr('fill', 'var(--text-primary)')
          .style('font-size', '16px')
          .style('font-family', 'KaTeX_Math, serif')
          .text(data.label);
      }
    });

    // Draw Live Canvas Texts
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const canvasTexts: Record<string, d3.Selection<SVGTextElement, any, null, undefined>> = {};
    texts.forEach(t => {
      const data = initialData.textData[t.id];
      if (!data) return;
      canvasTexts[t.id] = g.append('text')
        .attr('x', xScale(data.x))
        .attr('y', yScale(data.y))
        .attr('fill', data.color || 'var(--text-primary)')
        .style('font-size', '16px')
        .style('font-family', 'KaTeX_Math, serif')
        .text(data.evaluatedText);
    });

    // --- Expose Update Method for GSAP Animation ---
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (svgRef.current as any).updateGraph = () => {
      const newData = calculateGraphData();
      
      // Animate Grid Lines
      if (showGrid) {
        newData.gridData.forEach(line => {
          if (gridElements[line.id]) {
            gsap.to(gridElements[line.id].node(), {
              duration: 0.3,
              attr: { x1: xScale(line.x1), y1: yScale(line.y1), x2: xScale(line.x2), y2: yScale(line.y2) },
              ease: 'power2.out'
            });
          }
        });
      }

      // Animate Regions
      regions.forEach(r => {
        if (regionPaths[r.id]) {
          gsap.to(regionPaths[r.id].node(), {
            duration: 0.3,
            attr: { d: areaGen(newData.regionData[r.id]) ?? '' },
            ease: 'power2.out'
          });
        }
      });

      // Animate Highlights
      highlights.forEach(h => {
        if (highlightPaths[h.id]) {
          gsap.to(highlightPaths[h.id].node(), {
            duration: 0.3,
            attr: { d: lineGen(newData.highlightData[h.id]) ?? '' },
            ease: 'power2.out'
          });
        }
      });

      // Animate Lines
      functions.forEach(f => {
        if (functionPaths[f.id]) {
          gsap.to(functionPaths[f.id].node(), {
            duration: 0.3,
            attr: { d: lineGen(newData.functionData[f.id]) ?? '' },
            ease: 'power2.out'
          });
        }
      });

      // Animate Points and Guides
      points.forEach(p => {
        const data = newData.pointData[p.id];
        if (!data) return;

        if (pointCircles[p.id]) {
          gsap.to(pointCircles[p.id].node(), {
            duration: 0.3,
            attr: { cx: xScale(data.x), cy: yScale(data.y) },
            ease: 'power2.out'
          });
        }
        if (pointLabels[p.id]) {
          gsap.to(pointLabels[p.id].node(), {
            duration: 0.3,
            attr: { x: xScale(data.x) + 10, y: yScale(data.y) - 10 },
            ease: 'power2.out'
          });
        }
        if (p.showGuides && guidePaths[p.id]) {
          gsap.to(guidePaths[p.id][0].node(), { // vLine
            duration: 0.3,
            attr: { x1: xScale(data.x), y1: yScale(0), x2: xScale(data.x), y2: yScale(data.y) },
            ease: 'power2.out'
          });
          gsap.to(guidePaths[p.id][1].node(), { // hLine
            duration: 0.3,
            attr: { x1: xScale(0), y1: yScale(data.y), x2: xScale(data.x), y2: yScale(data.y) },
            ease: 'power2.out'
          });

          // Animate Axis Labels
          if (axisLabels[p.id]) {
             let labelIdx = 0;
             if (data.xLabel) {
               gsap.to(axisLabels[p.id][labelIdx++].node(), {
                 duration: 0.3,
                 attr: { x: xScale(data.x) },
                 ease: 'power2.out'
               });
             }
             if (data.yLabel) {
               gsap.to(axisLabels[p.id][labelIdx++].node(), {
                 duration: 0.3,
                 attr: { y: yScale(data.y) + 5 },
                 ease: 'power2.out'
               });
             }
          }
        }
      });

      // Animate Texts
      texts.forEach(t => {
        const data = newData.textData[t.id];
        if (!data || !canvasTexts[t.id]) return;
        
        // Update text content immediately (GSAP doesn't animate text content well without plugins)
        canvasTexts[t.id].text(data.evaluatedText);
        
        gsap.to(canvasTexts[t.id].node(), {
          duration: 0.3,
          attr: { x: xScale(data.x), y: yScale(data.y) },
          ease: 'power2.out'
        });
      });
    };

  // Only re-run the complete D3 setup if the structural definition changes
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [functions.length, regions.length, points.length, highlights.length, texts.length, domain[0], domain[1], showGrid, transformMatrix ? 'mat' : '']); 

  // --- React to Variable Changes ---
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if ((svgRef.current as any)?.updateGraph) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (svgRef.current as any).updateGraph();
    }
  }, [variables]); // Triggers when ANY variable changes

  return (
    <div className="card" style={{ width: '100%', maxWidth: '700px', margin: '0 auto', padding: '1rem' }}>
      <svg ref={svgRef}></svg>
    </div>
  );
}
