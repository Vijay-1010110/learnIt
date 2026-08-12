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
  const range = useSandboxStore((state) => state.range) || [-10, 10];
  const showGrid = useSandboxStore((state) => state.showGrid);
  const transformMatrix = useSandboxStore((state) => state.transformMatrix);
  const highlights = useSandboxStore((state) => state.highlights) || [];
  const texts = useSandboxStore((state) => state.texts) || [];
  const layout = useSandboxStore((state) => state.layout);

  const zoomTransformRef = useRef<d3.ZoomTransform>(d3.zoomIdentity);
  const prevPointsRef = useRef<Record<string, number>>({});

  // We memoize the X-values based on the domain so we don't recalculate the array layout constantly
  const xValues = useMemo(() => {
    return d3.range(domain[0] - 10, domain[1] + 10, (domain[1] - domain[0]) / 1000); // Expanded range and 1000x resolution for high curvature precision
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
    const margin = { top: 0, right: 0, bottom: 0, left: 0 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const svg = d3.select(svgRef.current)
      .attr('width', '100%')
      .attr('viewBox', `0 0 ${width} ${height}`)
      .style('cursor', 'grab');

    svg.selectAll('*').remove();

    // Create a clip path so zooming doesn't draw outside the axes
    svg.append("defs").append("clipPath")
      .attr("id", "clip")
      .append("rect")
      .attr("width", innerWidth)
      .attr("height", innerHeight)
      .attr("rx", 20)
      .attr("ry", 20);

    const gOuter = svg.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);
      
    const g = gOuter.append('g')
      .attr("clip-path", "url(#clip)");

    // Base scales (before zoom)
    const xScaleBase = d3.scaleLinear()
      .domain(domain)
      .range([0, innerWidth]);
      
    const yScaleBase = d3.scaleLinear()
      .domain(range) 
      .range([innerHeight, 0]);

    // Axis groups (appended to clipped group so they don't bleed out)
    const xAxisGroup = g.append('g').attr('color', 'var(--text-secondary)');
    const yAxisGroup = g.append('g').attr('color', 'var(--text-secondary)');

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

    const compiledMatrix: math.EvalFunction[] = [];
    if (transformMatrix) {
      transformMatrix.forEach(expr => {
        try { compiledMatrix.push(math.compile(expr)); } catch(e) {}
      });
    }

    const calculateGraphData = () => {
      let matrixVals: [number, number, number, number] | null = null;
      if (compiledMatrix.length === 4) {
        const scope: any = {};
        Object.values(variablesRef.current).forEach(v => scope[v.id] = Number(v.value));
        matrixVals = [
          compiledMatrix[0].evaluate(scope),
          compiledMatrix[1].evaluate(scope),
          compiledMatrix[2].evaluate(scope),
          compiledMatrix[3].evaluate(scope)
        ];
      }

      const functionData: Record<string, [number, number][]> = {};
      const rawYArrays: Record<string, number[]> = {};

      functions.forEach(f => {
        rawYArrays[f.id] = new Array(xValues.length);
        functionData[f.id] = new Array(xValues.length);
      });

      xValues.forEach((x, i) => {
        const scope: any = { x };
        Object.values(variablesRef.current).forEach(v => scope[v.id] = Number(v.value));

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
            scope[f.id] = y; 
          } catch (e) {
            rawYArrays[f.id][i] = 0;
            functionData[f.id][i] = [x, 0];
            scope[f.id] = 0;
          }
        });
      });

      const regionData: Record<string, {x: number, y0: number, y1: number}[]> = {};
      regions.forEach(r => {
        const topY = rawYArrays[r.topFunctionId] || xValues.map(() => 0);
        const botY = rawYArrays[r.bottomFunctionId] || xValues.map(() => 0);
        regionData[r.id] = xValues.map((x, i) => ({ x, y0: botY[i], y1: topY[i] }));
      });

      const pointData: Record<string, {x: number, y: number, label?: string, xLabel?: string, yLabel?: string, color?: string, showGuides?: boolean}> = {};
      const pointScope: any = {};
      Object.values(variablesRef.current).forEach(v => pointScope[v.id] = Number(v.value));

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
          
          // Clamp to prevent GSAP/SVG from choking on Infinity and defaulting to 0 (which caused the point to stick to the top edge)
          if (!isFinite(finalX)) finalX = finalX > 0 ? 10000 : -10000;
          if (!isFinite(finalY)) finalY = finalY > 0 ? 10000 : -10000;
          finalX = Math.max(-10000, Math.min(10000, finalX));
          finalY = Math.max(-10000, Math.min(10000, finalY));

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

      const gridData: {id: string, x1: number, y1: number, x2: number, y2: number, isAxis: boolean}[] = [];
      if (showGrid) {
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

      const highlightData: Record<string, [number, number][]> = {};
      highlights.forEach(h => {
          const corners = [
              [h.xDomain[0], h.yDomain[0]],
              [h.xDomain[1], h.yDomain[0]],
              [h.xDomain[1], h.yDomain[1]],
              [h.xDomain[0], h.yDomain[1]],
              [h.xDomain[0], h.yDomain[0]]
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

    const initialData = calculateGraphData();
    
    // --- Store D3 Selections ---
    const gridElements: Record<string, any> = {};
    const highlightPaths: Record<string, any> = {};
    const regionPaths: Record<string, any> = {};
    const functionPaths: Record<string, any> = {};
    const pointCircles: Record<string, any> = {};
    const pointLabels: Record<string, any> = {};
    const guidePaths: Record<string, any[]> = {};
    const axisLabels: Record<string, any[]> = {};
    const canvasTexts: Record<string, any> = {};

    if (showGrid) {
      initialData.gridData.forEach(line => {
        gridElements[line.id] = g.append('line')
          .attr('stroke', line.isAxis ? 'var(--axis-line)' : 'var(--grid-line)')
          .attr('stroke-width', line.isAxis ? 2 : 1);
      });
    }

    highlights.forEach(h => {
      highlightPaths[h.id] = g.append('path')
        .datum(initialData.highlightData[h.id])
        .attr('fill', h.color || 'rgba(255, 255, 0, 0.2)')
        .attr('stroke', 'none');
    });

    regions.forEach(r => {
      regionPaths[r.id] = g.append('path')
        .datum(initialData.regionData[r.id])
        .attr('fill', r.fill || 'rgba(0, 112, 243, 0.2)');
    });

    functions.forEach(f => {
      functionPaths[f.id] = g.append('path')
        .datum(initialData.functionData[f.id])
        .attr('fill', 'none')
        .attr('stroke', f.color || 'var(--primary-color)')
        .attr('stroke-width', 3)
        .attr('stroke-linecap', 'round');
    });

    points.forEach(p => {
      if (p.showGuides) {
        guidePaths[p.id] = [
          g.append('line').attr('stroke', 'var(--text-secondary)').attr('stroke-dasharray', '4'),
          g.append('line').attr('stroke', 'var(--text-secondary)').attr('stroke-dasharray', '4')
        ];
        const labels = [];
        if (p.xLabel) labels.push(g.append('text').attr('text-anchor', 'middle').attr('fill', 'var(--text-primary)').style('font-size', '16px').style('font-family', 'KaTeX_Math, serif'));
        if (p.yLabel) labels.push(g.append('text').attr('text-anchor', 'end').attr('fill', 'var(--text-primary)').style('font-size', '16px').style('font-family', 'KaTeX_Math, serif'));
        axisLabels[p.id] = labels;
      }
      pointCircles[p.id] = g.append('circle').attr('r', 6).attr('fill', p.color || 'var(--primary-color)');
      if (p.label) {
        pointLabels[p.id] = g.append('text').attr('fill', 'var(--text-primary)').style('font-size', '16px').style('font-family', 'KaTeX_Math, serif');
      }
    });

    texts.forEach(t => {
      canvasTexts[t.id] = g.append('text')
        .attr('fill', t.color || 'var(--text-primary)')
        .style('font-size', '16px')
        .style('font-family', 'KaTeX_Math, serif');
    });

    // --- Master Render Function (handles zoom AND data changes) ---
    const render = (data: any, transform: d3.ZoomTransform, animate: boolean = false) => {
      const currentXScale = transform.rescaleX(xScaleBase);
      const currentYScale = transform.rescaleY(yScaleBase);

      const xAxis = d3.axisBottom(currentXScale).tickFormat(() => "");
      const yAxis = d3.axisLeft(currentYScale).tickFormat(() => "");

      xAxisGroup.attr('transform', `translate(0, ${currentYScale(0)})`).call(xAxis as any).style('opacity', transformMatrix ? 0 : 1);
      yAxisGroup.attr('transform', `translate(${currentXScale(0)}, 0)`).call(yAxis as any).style('opacity', transformMatrix ? 0 : 1);

      const yMin = (range[0] || -10) * 5;
      const yMax = (range[1] || 10) * 5;
      const lineGen = d3.line<[number, number]>()
        .defined(d => !isNaN(d[1]) && d[1] > yMin && d[1] < yMax)
        .x(d => currentXScale(d[0]))
        .y(d => currentYScale(d[1]))
        .curve(d3.curveLinear);
      const areaGen = d3.area<{ x: number, y0: number, y1: number }>().x(d => currentXScale(d.x)).y0(d => currentYScale(d.y0)).y1(d => currentYScale(d.y1)).curve(d3.curveLinear);

      const dur = animate ? 0.3 : 0;

      if (showGrid) {
        data.gridData.forEach((line: any) => {
          gsap.to(gridElements[line.id].node(), { duration: dur, attr: { x1: currentXScale(line.x1), y1: currentYScale(line.y1), x2: currentXScale(line.x2), y2: currentYScale(line.y2) }, ease: 'power2.out' });
        });
      }
      highlights.forEach(h => {
        gsap.to(highlightPaths[h.id].node(), { duration: dur, attr: { d: lineGen(data.highlightData[h.id]) ?? '' }, ease: 'power2.out' });
      });
      regions.forEach(r => {
        gsap.to(regionPaths[r.id].node(), { duration: dur, attr: { d: areaGen(data.regionData[r.id]) ?? '' }, ease: 'power2.out' });
      });
      functions.forEach(f => {
        gsap.to(functionPaths[f.id].node(), { duration: dur, attr: { d: lineGen(data.functionData[f.id]) ?? '' }, ease: 'power2.out' });
      });
      points.forEach(p => {
        const pd = data.pointData[p.id];
        if (!pd) return;
        // Points must track the mathematical curve perfectly without straight-line linear interpolation lag.
        // Since sliders provide continuous dense updates, snapping instantly (dur=0) yields a perfect, lag-free curve trace.
        const actualDur = 0;

        gsap.to(pointCircles[p.id].node(), { duration: actualDur, attr: { cx: currentXScale(pd.x), cy: currentYScale(pd.y) }, ease: 'power2.out' });
        if (pointLabels[p.id]) gsap.to(pointLabels[p.id].node(), { duration: actualDur, attr: { x: currentXScale(pd.x) + 10, y: currentYScale(pd.y) - 10 }, ease: 'power2.out' });
        
        if (p.showGuides && guidePaths[p.id]) {
          gsap.to(guidePaths[p.id][0].node(), { duration: actualDur, attr: { x1: currentXScale(pd.x), y1: currentYScale(0), x2: currentXScale(pd.x), y2: currentYScale(pd.y) }, ease: 'power2.out' });
          gsap.to(guidePaths[p.id][1].node(), { duration: actualDur, attr: { x1: currentXScale(0), y1: currentYScale(pd.y), x2: currentXScale(pd.x), y2: currentYScale(pd.y) }, ease: 'power2.out' });
          if (axisLabels[p.id]) {
             let labelIdx = 0;
             if (pd.xLabel) {
               const lbl = axisLabels[p.id][labelIdx++];
               lbl.text(pd.xLabel);
               gsap.to(lbl.node(), { duration: actualDur, attr: { x: currentXScale(pd.x), y: currentYScale(0) + 20 }, ease: 'power2.out' });
             }
             if (pd.yLabel) {
               const lbl = axisLabels[p.id][labelIdx++];
               lbl.text(pd.yLabel);
               gsap.to(lbl.node(), { duration: actualDur, attr: { y: currentYScale(pd.y) + 5, x: currentXScale(0) - 10 }, ease: 'power2.out' });
             }
          }
        }
      });
      texts.forEach(t => {
        const td = data.textData[t.id];
        if (!td) return;
        canvasTexts[t.id].text(td.evaluatedText);
        gsap.to(canvasTexts[t.id].node(), { duration: dur, attr: { x: currentXScale(td.x), y: currentYScale(td.y) }, ease: 'power2.out' });
      });
    };

    // Initial render
    render(initialData, zoomTransformRef.current, false);

    // Export update method for the variable useEffect
    (svgRef.current as any).updateGraph = () => {
      render(calculateGraphData(), zoomTransformRef.current, true);
    };

    if (layout?.enableZoom) {
      const zoom = d3.zoom<SVGSVGElement, unknown>()
        .scaleExtent([0.1, 10])
        .on('zoom', (event) => {
          zoomTransformRef.current = event.transform;
          render(calculateGraphData(), event.transform, false);
        })
        .on('start', () => svg.style('cursor', 'grabbing'))
        .on('end', () => svg.style('cursor', 'grab'));
  
      svg.call(zoom as any);
    }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [functions.length, regions.length, points.length, highlights.length, texts.length, domain[0], domain[1], showGrid, transformMatrix ? 'mat' : '']); 

  useEffect(() => {
    if ((svgRef.current as any)?.updateGraph) {
      (svgRef.current as any).updateGraph();
    }
  }, [variables]);

  return (
    <div style={{ 
      width: '100%', 
      height: layout?.height || 'auto',
      position: 'relative',
      padding: 0,
      overflow: 'hidden',
      background: 'rgba(0, 0, 0, 0.25)',
      borderRadius: '12px',
      border: '1px solid rgba(255, 255, 255, 0.08)'
    }}>
      <svg ref={svgRef} style={{ width: '100%', height: layout?.height ? '100%' : 'auto', display: 'block' }}></svg>
      {layout?.enableZoom && (
        <div style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', background: 'var(--bg-card)', border: '1px solid var(--border-color)', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem', color: 'var(--text-secondary)', pointerEvents: 'none', opacity: 0.8 }}>
          Scroll to Zoom / Drag to Pan
        </div>
      )}
    </div>
  );
}
