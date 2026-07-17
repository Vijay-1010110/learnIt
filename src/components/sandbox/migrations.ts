import { AnySandboxConfig, SandboxConfigLatest } from '@/types/sandbox';

/**
 * Sandbox Configuration Migration Pipeline
 * 
 * This file handles upgrading older JSON configurations into the latest
 * schema version expected by the Sandbox Engine. This ensures backwards 
 * compatibility for all legacy courses without requiring database migrations.
 */

const CURRENT_SCHEMA_VERSION = 2;

/**
 * Master migration function that takes any valid or legacy config
 * and transforms it step-by-step into the latest schema.
 */
export function migrateSandboxConfig(config: AnySandboxConfig): SandboxConfigLatest {
  // If no schema version is provided, assume it's V1 (legacy)
  let currentConfig = { ...config };
  
  if (!currentConfig.schemaVersion) {
    currentConfig.schemaVersion = 1;
  }

  // Future migration pipeline example:
  if (currentConfig.schemaVersion === 1 && CURRENT_SCHEMA_VERSION >= 2) {
    currentConfig = migrateV1toV2(currentConfig);
  }
  // if (currentConfig.schemaVersion === 2 && CURRENT_SCHEMA_VERSION >= 3) {
  //   currentConfig = migrateV2toV3(currentConfig);
  // }

  return currentConfig as SandboxConfigLatest;
}

// ---------------------------------------------------------
// MIGRATION STEPS (Add new functions here as the schema evolves)
// ---------------------------------------------------------

function migrateV1toV2(v1Config: any): SandboxConfigLatest {
  // 1. Create a deep copy
  const v2Config = { ...v1Config };
  
  // 2. Perform transformations
  
  // Map simplified { name, default } variables to V1's { id, value } requirement
  if (v2Config.variables && Array.isArray(v2Config.variables)) {
    v2Config.variables = v2Config.variables.map((v: any) => ({
      ...v,
      id: v.id || v.name,
      value: v.value !== undefined ? v.value : (v.default !== undefined ? v.default : 0),
    }));
  }

  // Map simplified expression to V1's functions array
  if (v2Config.expression && !v2Config.functions) {
    v2Config.functions = [
      { id: 'func-1', expr: v2Config.expression, color: '#3b82f6' }
    ];
  }
  
  // 3. Increment version
  v2Config.schemaVersion = 2;
  return v2Config as SandboxConfigLatest;
}
