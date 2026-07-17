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

export interface SandboxConfigV2 extends SandboxConfigV1 {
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
// LATEST: The schema that the engine currently consumes
// ---------------------------------------------------------
// Whenever you update the engine's requirements, update this interface.
export type SandboxConfigLatest = SandboxConfigV2 & {
  schemaVersion: 2; // Increment this when making breaking changes
};

// ---------------------------------------------------------
// MIGRATION HELPER TYPES
// ---------------------------------------------------------
export type AnySandboxConfig = SandboxConfigV1 | SandboxConfigV2 | any;
