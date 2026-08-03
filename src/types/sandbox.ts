/**
 * Sandbox Engine Type Definitions and Versioning
 */

// ---------------------------------------------------------
// VERSION 1: Original Schema
// ---------------------------------------------------------
export interface SandboxConfigV1 {
  schemaVersion?: 1;
  playgroundType?: '2D_MATH' | '3D_PHYSICS' | 'QUIZ' | 'EXPRESSION';
  graphType?: string;
  variables?: Array<{
    id: string;
    value: number | string | boolean;
    min?: number;
    max?: number;
  }>;
  tools?: Array<{
    id: string;
    type: 'SLIDER' | 'BUTTON' | 'PLAYBACK';
    label: string;
    targetVariableId?: string;
    actionExpr?: string;
    speed?: number;
    hideValue?: boolean;
  }>;
  functions?: Array<{
    id: string;
    expr: string;
    color?: string;
  }>;
  regions?: Array<any>;
  points?: Array<{
    id: string;
    x?: number;
    y?: number;
    xExpr?: string;
    yExpr?: string;
    color?: string;
    label?: string;
    xLabel?: string;
    yLabel?: string;
    showGuides?: boolean;
  }>;
  domain?: [number, number];
  showGrid?: boolean;
  transformMatrix?: number[];
  highlights?: Array<any>;
  texts?: Array<any>;
  layout?: {
    width?: string;
    float?: 'left' | 'right' | 'none';
    enableZoom?: boolean;
  };
  quiz?: {
    question: string;
    type: 'MULTIPLE_CHOICE' | 'CHECKBOXES';
    options: Array<{
      id: string;
      text: string;
      isCorrect: boolean;
      explanation?: string;
    }>;
  };
  expressions?: Array<{
    id: string;
    latex: string;
    size?: 'normal' | 'large' | 'huge';
  }>;
}

// ---------------------------------------------------------
// VERSION 2: SVGSandboxConfig
// ---------------------------------------------------------
export interface SVGSandboxConfig {
  schemaVersion?: 2;
  playgroundType?: 'SVG_SCENE';
  viewBox: string; // e.g., "0 0 500 500"
  requireCompletion?: boolean;
  objects: Array<{
    id: string;
    assetType: 'gear' | 'cannon' | 'rocket' | 'ball' | 'custom_svg' | 'sprite_sequence' | 'raw_svg' | 'custom' | 'fraction' | 'text_input';
    assetUrl?: string; // e.g., '/assets/svg_animation/candle.svg'
    metaDataUrl?: string; // e.g., '/assets/svg_animation/candle.json'
    baseX: number;
    baseY: number;
    baseScale: number;
    baseColor: string;
    customProps?: Record<string, any>;
    bindings: Array<{
      property: 'rotation' | 'x' | 'y' | 'scale' | 'color' | 'frame' | 'opacity' | 'strokeDashoffset';
      expression: string; // mathematical expression tied to state variables
    }>;
  }>;
  // It also needs the standard UI configuration (tools, layout)
  variables?: Array<{
    id: string;
    value: number | string | boolean;
    min?: number;
    max?: number;
  }>;
  tools?: Array<{
    id: string;
    type: 'SLIDER' | 'BUTTON' | 'PLAYBACK';
    label: string;
    targetVariableId?: string;
    actionExpr?: string;
    speed?: number;
  }>;
  layout?: {
    width?: string;
    float?: 'left' | 'right' | 'none';
  };
}

// ---------------------------------------------------------
// VERSION 2: Added Gravity, 3D Objects, and Simplified Expressions
// ---------------------------------------------------------
export type SandboxLayout = {
  mobile?: {
    flexDirection?: 'column' | 'column-reverse' | 'row' | 'row-reverse';
    visualHeight?: string;
    textFontSize?: string;
    textAlignment?: 'left' | 'center' | 'justify' | 'right';
  };
  desktop?: {
    flexDirection?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
    visualWidth?: string;
    textWidth?: string;
    textFontSize?: string;
    textAlignment?: 'left' | 'center' | 'justify' | 'right';
  };
};

export interface SandboxConfigV2 extends Omit<SandboxConfigV1, 'schemaVersion'> {
  schemaVersion?: 2;
  responsiveLayout?: SandboxLayout;
  expression?: string;
  gravity?: number;
  objects?: Array<{
    type: 'sphere' | 'cube';
    mass: number;
    initialPosition?: [number, number, number];
    initialVelocity?: [number, number, number];
    yExpr?: string;
  }>;
}

// ---------------------------------------------------------
// VERSION 3: Baked Animation Config (Upgraded for Interactive Scenes)
// ---------------------------------------------------------
export interface BakedAnimationConfig {
  schemaVersion?: 3;
  playgroundType: 'BAKED_ANIMATION';
  assetUrl: string;
  assetType: 'video' | 'lottie' | 'svg' | 'gif' | 'webm';
  scrubVariableId?: string; // Made optional since observation challenges might not use a scrubber
  duration?: number;
  variables?: Array<{
    id: string;
    value: number | string | boolean;
    min?: number;
    max?: number;
  }>;
  tools?: Array<{
    id: string;
    type: 'SLIDER' | 'BUTTON' | 'PLAYBACK' | 'TOGGLE';
    label: string;
    targetVariableId?: string;
    actionExpr?: string;
    speed?: number;
    autoPlay?: boolean;
    hidden?: boolean;
  }>;
  responsiveLayout?: SandboxLayout;
  
  // Interactive Scene Additions
  playbackOptions?: {
    loop: boolean;
    showControls: boolean;
  };
  clickZones?: Array<{
    id: string;
    x: number; // Percentage (0-100)
    y: number; // Percentage (0-100)
    width: number; // Percentage (0-100)
    height: number; // Percentage (0-100)
    isCorrect: boolean;
    feedbackText: string;
  }>;
  challengeLogic?: {
    requiredCorrectClicks: number;
    completionMessage: string;
  };
}

// ---------------------------------------------------------
// VERSION 4: Function Machine Interactive Engine
// ---------------------------------------------------------
export interface FunctionMachineConfig {
  schemaVersion?: 4;
  playgroundType: 'FUNCTION_MACHINE';
  machineType: 'BASIC' | 'DRAG_DROP' | 'REVERSIBLE' | 'GROWING_CIRCLE';
  
  // Basic properties
  inputLabel?: string;
  outputLabel?: string;
  ruleLabel?: string;
  ruleExpression?: string; // e.g. "x * 2" or "x^2"
  
  // Growing circle config
  showCircle?: boolean;
  
  // Drag and drop config
  draggableTiles?: Array<{
    id: string;
    label: string;
    inputLabel: string;
    ruleLabel: string;
    outputLabel: string;
  }>;
  
  // Base configuration
  variables?: Array<{
    id: string;
    value: number | string | boolean;
    min?: number;
    max?: number;
  }>;
  tools?: Array<{
    id: string;
    type: 'SLIDER' | 'BUTTON' | 'TOGGLE' | 'DROPDOWN';
    label: string;
    targetVariableId?: string;
    options?: Array<{ label: string; value: string | number }>;
  }>;
  responsiveLayout?: SandboxLayout;
}

// ---------------------------------------------------------
// LATEST: The schema that the engine currently consumes
// ---------------------------------------------------------
// Whenever you update the engine's requirements, update this interface.
export type SandboxConfigLatest = SandboxConfigV1 | SVGSandboxConfig | (SandboxConfigV2 & { schemaVersion: 2 }) | (BakedAnimationConfig & { schemaVersion: 3 }) | (FunctionMachineConfig & { schemaVersion: 4 });

// ---------------------------------------------------------
// MIGRATION HELPER TYPES
// ---------------------------------------------------------
export type AnySandboxConfig = SandboxConfigV1 | SandboxConfigV2 | BakedAnimationConfig | FunctionMachineConfig | any;
