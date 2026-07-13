import { create } from 'zustand';

// Defines a generic sandbox state
export type SandboxVariable = {
  id: string;
  value: number;
  min: number;
  max: number;
};

export type SandboxTool = {
  id: string;
  type: 'SLIDER' | 'DRAG_POINT' | 'TOGGLE' | 'PLAYBACK';
  targetVariableId: string;
  label: string;
  speed?: number;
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

export type SandboxState = {
  variables: Record<string, SandboxVariable>;
  tools: SandboxTool[];
  functions: SandboxFunction[];
  regions: SandboxRegion[];
  points: SandboxPoint[];
  highlights: SandboxHighlight[];
  texts: SandboxText[];
  domain: [number, number];
  showGrid?: boolean;
  transformMatrix?: [string, string, string, string];
  setVariable: (id: string, value: number) => void;
  loadConfig: (
    variables: SandboxVariable[], 
    tools: SandboxTool[], 
    functions?: SandboxFunction[], 
    regions?: SandboxRegion[], 
    points?: SandboxPoint[],
    domain?: [number, number],
    showGrid?: boolean,
    transformMatrix?: [string, string, string, string],
    highlights?: SandboxHighlight[],
    texts?: SandboxText[]
  ) => void;
};

export const useSandboxStore = create<SandboxState>((set) => ({
  variables: {},
  tools: [],
  functions: [],
  regions: [],
  points: [],
  highlights: [],
  texts: [],
  domain: [-10, 10],
  setVariable: (id, value) =>
    set((state) => ({
      variables: {
        ...state.variables,
        [id]: { ...state.variables[id], value },
      },
    })),
  loadConfig: (variablesList, tools, functions = [], regions = [], points = [], domain = [-10, 10], showGrid = false, transformMatrix, highlights = [], texts = []) => {
    const variables: Record<string, SandboxVariable> = {};
    variablesList.forEach((v) => (variables[v.id] = v));
    set({ variables, tools, functions, regions, points, domain, showGrid, transformMatrix, highlights, texts });
  },
}));
