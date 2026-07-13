'use client';
import { useEffect } from 'react';
import { useSandboxStore, SandboxVariable, SandboxTool } from '@/store/sandboxStore';

// This acts as our mock database payload from the Admin Level Editor
const INITIAL_VARIABLES: SandboxVariable[] = [
  { id: 'freq', value: 1, min: 0.1, max: 5 },
  { id: 'amp', value: 1, min: 0.1, max: 4 },
];

const INITIAL_TOOLS: SandboxTool[] = [
  { id: 't1', type: 'SLIDER', targetVariableId: 'freq', label: 'Frequency (Hz)' },
  { id: 't2', type: 'SLIDER', targetVariableId: 'amp', label: 'Amplitude' },
];

export default function SandboxInitializer() {
  const loadConfig = useSandboxStore((state) => state.loadConfig);

  useEffect(() => {
    // Simulate loading the sandbox configuration when a user enters this lesson/level
    loadConfig(INITIAL_VARIABLES, INITIAL_TOOLS);
  }, [loadConfig]);

  return null; // This is a logic-only component
}
