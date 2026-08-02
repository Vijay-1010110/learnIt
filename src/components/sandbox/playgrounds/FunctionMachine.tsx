'use client';
import React, { useMemo } from 'react';
import * as math from 'mathjs';
import { useSandboxStore } from '@/store/sandboxStore';
import { FunctionMachineConfig } from '@/types/sandbox';

export default function FunctionMachine({ config }: { config: FunctionMachineConfig }) {
  const variables = useSandboxStore((state) => state.variables);

  // Safely extract a variable's value
  const getVar = (id: string, fallback: number | string = 0) => {
    return variables[id]?.value ?? fallback;
  };

  // Compile math expressions based on variables
  const evaluateExpr = (expr: string, fallback: number | string = 0) => {
    try {
      const scope: any = {};
      Object.values(variables).forEach(v => scope[v.id] = Number(v.value));
      return math.evaluate(expr, scope);
    } catch (e) {
      return fallback;
    }
  };

  const { machineType } = config;

  // Render logic based on machine type
  if (machineType === 'BASIC') {
    // E.g. Lesson 3 Slide 3: Doubling vs Squaring
    const ruleType = getVar('rule_type', 'double'); // from a dropdown tool
    const inputVal = Number(getVar('input_val', 3));
    
    let outputVal: any = 0;
    let ruleText = '';
    let isBroken = false;
    
    if (config.ruleExpression) {
      outputVal = evaluateExpr(config.ruleExpression, 0);
      ruleText = config.ruleExpression.replace(/\*/g, '×');
      if (typeof outputVal === 'number' && !isFinite(outputVal)) {
        isBroken = true;
        outputVal = 'ERR';
      }
    } else {
      if (ruleType === 'double') {
        outputVal = inputVal * 2;
        ruleText = '× 2';
      } else {
        outputVal = inputVal * inputVal;
        ruleText = '^ 2';
      }
    }

    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] w-full bg-slate-900 rounded-xl p-8 shadow-xl">
        <div className="flex items-center gap-6">
          {/* Input */}
          <div className="flex flex-col items-center bg-slate-800 p-6 rounded-xl border-4 border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]">
            <span className="text-slate-400 font-bold mb-2 uppercase tracking-wider">{config.inputLabel || 'Input'}</span>
            <span className="text-4xl font-black text-white">{inputVal}</span>
          </div>

          {/* Arrow */}
          <div className="flex items-center text-indigo-500">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </div>

          {/* Machine */}
          <div className={`flex flex-col items-center p-8 rounded-2xl border-4 relative overflow-hidden transition-all duration-300 ${isBroken ? 'bg-red-900 border-red-500 shadow-[0_0_40px_rgba(239,68,68,0.8)] scale-110' : 'bg-indigo-900 border-indigo-400 shadow-[0_0_30px_rgba(99,102,241,0.6)]'}`}>
            <div className={`absolute inset-0 opacity-20 ${isBroken ? 'bg-red-500 animate-ping' : 'bg-indigo-500 animate-pulse'}`}></div>
            <span className={`font-bold mb-2 uppercase tracking-wider z-10 ${isBroken ? 'text-red-200' : 'text-indigo-200'}`}>{config.ruleLabel || 'Rule'}</span>
            <span className="text-3xl font-black text-white z-10 font-mono">{isBroken ? '💥' : ruleText}</span>
          </div>

          {/* Arrow */}
          <div className="flex items-center text-indigo-500">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </div>

          {/* Output */}
          <div className={`flex flex-col items-center p-6 rounded-xl border-4 transition-all duration-300 ${isBroken ? 'bg-red-950 border-red-800 shadow-[0_0_15px_rgba(239,68,68,0.3)]' : 'bg-emerald-900 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]'}`}>
            <span className={`font-bold mb-2 uppercase tracking-wider ${isBroken ? 'text-red-400' : 'text-emerald-300'}`}>{config.outputLabel || 'Output'}</span>
            <span className={`text-4xl font-black ${isBroken ? 'text-red-500' : 'text-white'}`}>{isBroken ? 'DIV/0' : outputVal}</span>
          </div>
        </div>
      </div>
    );
  }

  if (machineType === 'GROWING_CIRCLE') {
    // Lesson 4 Slide 1
    const radius = Number(getVar('radius', 5));
    const area = Math.PI * radius * radius;

    return (
      <div className="flex flex-col md:flex-row items-center justify-center gap-12 min-h-[400px] w-full bg-slate-900 rounded-xl p-8">
        <div className="flex flex-col items-center w-1/2">
          <div className="relative flex items-center justify-center w-64 h-64 border-2 border-slate-700 rounded-full overflow-hidden bg-slate-800">
             <div 
               className="bg-indigo-500 rounded-full opacity-50 transition-all duration-300 ease-out" 
               style={{ width: `${(radius / 10) * 100}%`, height: `${(radius / 10) * 100}%` }}
             ></div>
             <div className="absolute flex flex-col items-center">
               <span className="text-white font-bold">r = {radius}</span>
             </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 w-1/2">
           <div className="bg-indigo-900 p-6 rounded-2xl border-2 border-indigo-400 w-full max-w-sm text-center shadow-lg">
             <div className="text-indigo-200 text-sm font-bold uppercase mb-2">Rule: Square it, then multiply by π</div>
             <div className="text-2xl font-mono text-white">A(r) = π × {radius}²</div>
           </div>
           
           <div className="bg-emerald-900 p-6 rounded-2xl border-2 border-emerald-500 w-full max-w-sm text-center shadow-lg">
             <div className="text-emerald-300 text-sm font-bold uppercase mb-2">Area (Output)</div>
             <div className="text-4xl font-black text-white">{area.toFixed(2)}</div>
           </div>
        </div>
      </div>
    );
  }

  if (machineType === 'DRAG_DROP') {
    // Lesson 4 Slide 2
    const activeDomain = getVar('active_domain', 'none'); // 'physics', 'economics', 'programming'
    
    let inputStr = "???";
    let ruleStr = "???";
    let outputStr = "???";

    if (activeDomain === 'physics') {
      inputStr = "Time"; ruleStr = "Gravity"; outputStr = "Distance Fallen";
    } else if (activeDomain === 'economics') {
      inputStr = "Price"; ruleStr = "Demand Curve"; outputStr = "Sales";
    } else if (activeDomain === 'programming') {
      inputStr = "User Password"; ruleStr = "Encryption Alg"; outputStr = "Secure Hash";
    }

    return (
      <div className="flex flex-col items-center justify-center gap-12 min-h-[400px] w-full bg-slate-900 rounded-xl p-8">
        <div className="text-xl font-bold text-slate-300 mb-4 text-center">
          {activeDomain === 'none' ? 'Click a button below to load a domain into the engine.' : `Active Domain: ${activeDomain.toString().toUpperCase()}`}
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-center bg-slate-800 p-6 rounded-xl border-2 border-slate-600 min-w-[120px]">
            <span className="text-slate-400 font-bold mb-2 uppercase text-sm">Input</span>
            <span className="text-xl font-bold text-white text-center">{inputStr}</span>
          </div>

          <div className="text-slate-500">➔</div>

          <div className="flex flex-col items-center bg-indigo-900 p-8 rounded-2xl border-4 border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.4)] min-w-[160px]">
            <span className="text-indigo-200 font-bold mb-2 uppercase tracking-wider">Rule</span>
            <span className="text-2xl font-black text-white text-center">{ruleStr}</span>
          </div>

          <div className="text-slate-500">➔</div>

          <div className="flex flex-col items-center bg-slate-800 p-6 rounded-xl border-2 border-slate-600 min-w-[120px]">
            <span className="text-slate-400 font-bold mb-2 uppercase text-sm">Output</span>
            <span className="text-xl font-bold text-white text-center">{outputStr}</span>
          </div>
        </div>
      </div>
    );
  }

  if (machineType === 'REVERSIBLE') {
    // Lesson 4 Slide 3
    const isReverse = getVar('reverse_mode', false) === true || getVar('reverse_mode', false) === 'true';

    return (
      <div className="flex flex-col items-center justify-center min-h-[350px] w-full bg-slate-900 rounded-xl p-8">
        
        <div className={`flex items-center gap-6 transition-transform duration-1000 ${isReverse ? 'flex-row-reverse' : 'flex-row'}`}>
          {/* Input Node */}
          <div className={`flex flex-col items-center p-6 rounded-xl border-4 shadow-lg transition-colors duration-500 ${isReverse ? 'bg-emerald-900 border-emerald-500' : 'bg-slate-800 border-indigo-500'}`}>
            <span className="text-slate-300 font-bold mb-2 uppercase text-sm">{isReverse ? 'Discovered Input' : 'Input'}</span>
            <span className="text-4xl font-black text-white">5</span>
          </div>

          {/* Arrow */}
          <div className={`flex items-center transition-colors duration-500 ${isReverse ? 'text-red-500 rotate-180' : 'text-indigo-500'}`}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </div>

          {/* Machine */}
          <div className={`flex flex-col items-center p-8 rounded-2xl border-4 shadow-2xl transition-colors duration-500 ${isReverse ? 'bg-red-900 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.6)]' : 'bg-indigo-900 border-indigo-500 shadow-[0_0_30px_rgba(99,102,241,0.6)]'}`}>
            <span className="text-slate-200 font-bold mb-2 uppercase tracking-wider">{isReverse ? 'Inverse Rule' : 'Rule'}</span>
            <span className="text-3xl font-black text-white font-mono">{isReverse ? '√ (Square Root)' : '^ 2 (Square)'}</span>
          </div>

          {/* Arrow */}
          <div className={`flex items-center transition-colors duration-500 ${isReverse ? 'text-red-500 rotate-180' : 'text-indigo-500'}`}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </div>

          {/* Output Node */}
          <div className={`flex flex-col items-center p-6 rounded-xl border-4 shadow-lg transition-colors duration-500 ${isReverse ? 'bg-slate-800 border-red-500' : 'bg-emerald-900 border-emerald-500'}`}>
            <span className="text-slate-300 font-bold mb-2 uppercase text-sm">{isReverse ? 'Found Output' : 'Output'}</span>
            <span className="text-4xl font-black text-white">25</span>
          </div>
        </div>

      </div>
    );
  }

  return <div>Unknown Machine Type</div>;
}
