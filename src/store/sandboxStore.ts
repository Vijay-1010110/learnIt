import { create } from 'zustand';
import * as math from 'mathjs';

// Defines a generic sandbox state
export type SandboxVariable = {
  id: string;
  value: number | string | boolean;
  min?: number;
  max?: number;
};

export type SandboxTool = {
  id: string;
  type: 'SLIDER' | 'DRAG_POINT' | 'TOGGLE' | 'PLAYBACK' | 'TEXT_INPUT' | 'BUTTON';
  targetVariableId?: string; // Optional because BUTTON might not target one specific var
  label: string;
  speed?: number;
  actionExpr?: string; // For BUTTON: dynamic math.js expression to evaluate on click
  isNumeric?: boolean; // For TEXT_INPUT: locks the input domain to strictly numeric values
};

export type SandboxFunction = {
  id: string;
  expr: string;
  color?: string;
};

export type SandboxRegion = {
  id: string;
  topFunctionId: string;
  bottomFunctionId: string;
  fill?: string;
};

export type SandboxPoint = {
  id: string;
  xExpr: string;
  yExpr: string;
  label?: string;
  xLabel?: string;
  yLabel?: string;
  color?: string;
  showGuides?: boolean;
};

export type SandboxHighlight = {
  id: string;
  type: 'RECT';
  xDomain: [number, number];
  yDomain: [number, number];
  color?: string;
};

export type SandboxText = {
  id: string;
  text: string;
  x: number;
  y: number;
  color?: string;
};

export type SandboxLayout = {
  width?: string;
  height?: string;
  float?: string;
  align?: string;
  enableZoom?: boolean;
};

export type SandboxState = {
  isQuizCompleted: boolean;
  setQuizCompleted: (val: boolean) => void;
  variables: Record<string, SandboxVariable>;
  tools: SandboxTool[];
  functions: SandboxFunction[];
  regions: SandboxRegion[];
  points: SandboxPoint[];
  highlights: SandboxHighlight[];
  texts: SandboxText[];
  domain: [number, number];
  range?: [number, number];
  showGrid?: boolean;
  transformMatrix?: [string, string, string, string];
  layout?: SandboxLayout;
  setVariable: (id: string, value: number | string | boolean) => void;
  evaluateAction: (expr: string) => void;
  loadConfig: (
    variables: SandboxVariable[], 
    tools: SandboxTool[], 
    functions?: SandboxFunction[], 
    regions?: SandboxRegion[], 
    points?: SandboxPoint[],
    domain?: [number, number],
    range?: [number, number],
    showGrid?: boolean,
    transformMatrix?: [string, string, string, string],
    highlights?: SandboxHighlight[],
    texts?: SandboxText[],
    layout?: SandboxLayout
  ) => void;
};

export const useSandboxStore = create<SandboxState>((set, get) => ({
  isQuizCompleted: false,
  setQuizCompleted: (val) => set({ isQuizCompleted: val }),
  variables: {},
  tools: [],
  functions: [],
  regions: [],
  points: [],
  highlights: [],
  texts: [],
  domain: [-10, 10],
  range: undefined,
  layout: undefined,
  setVariable: (id, value) =>
    set((state) => ({
      variables: {
        ...state.variables,
        [id]: { ...state.variables[id], value },
      },
    })),
  evaluateAction: (expr: string) => {
    set((state) => {
      try {
        const scope: any = {};
        Object.values(state.variables).forEach(v => scope[v.id] = v.value);
        
        try {
          math.evaluate(expr, scope);
        } catch {
          // JS Function fallback for expressions with &&, ||, or custom JS syntax
          const keys = Object.keys(scope);
          const fn = new Function('scope', `
            ${keys.map(k => `let ${k} = scope['${k}'];`).join('\n')}
            let _val = scope['_val'];
            ${expr};
            ${keys.map(k => `scope['${k}'] = ${k};`).join('\n')}
          `);
          fn(scope);
        }

        // Map the mutated scope back to variables
        const newVariables = { ...state.variables };
        let hasChanges = false;
        Object.keys(newVariables).forEach(key => {
          if (scope[key] !== undefined && scope[key] !== newVariables[key].value) {
            newVariables[key] = { ...newVariables[key], value: scope[key] };
            hasChanges = true;
          }
        });

        if (hasChanges) {
            return { variables: newVariables };
        }
        return state;
      } catch (e) {
        console.error('Failed to evaluate action:', e);
        return state;
      }
    });
  },
  loadConfig: (variablesList, tools, functions = [], regions = [], points = [], domain = [-10, 10], range, showGrid = false, transformMatrix, highlights = [], texts = [], layout) => {
    const variables: Record<string, SandboxVariable> = {};
    variablesList.forEach((v) => (variables[v.id] = v));
    set({ variables, tools, functions, regions, points, domain, range, showGrid, transformMatrix, highlights, texts, layout });
  },
}));
