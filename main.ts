/**
 * Pasar Senja Spot-the-Difference Game Submission Script
 * 
 * Orchestrates the packaging of the game directory, screenshots, and
 * compilation of the canonical Makefun game dossier for submission.
 * 
 * Operating Requirements:
 * - Executed with Node 22 (ES module TypeScript run directly).
 * - Uses Node standard library APIs exclusively.
 * - Resolves all resource locations relative to import.meta.url.
 * - Ensures deterministic output with no timestamps or randomness.
 */

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

/** Configuration parameters for dossier building according to competition rules. */
const DOSSIER_CONFIG = {
  text_max_bytes: 163840,
  screenshots: {
    max: 4,
    max_bytes: 262144
  },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000
} as const;

/** List of asset directories to replicate into the distribution output. */
const ASSET_DIRECTORIES = ['game', 'screenshots'] as const;

/**
 * Resolves the absolute filesystem directory where this script resides.
 */
function getWorkspaceRoot(): string {
  const currentFilePath = fileURLToPath(import.meta.url);
  return dirname(currentFilePath);
}

/**
 * Determines the destination output directory from environment or default path.
 */
function getOutputDirectory(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || '/output';
}

/**
 * Replicates source directories into the destination folder if they exist.
 */
function populateOutputs(rootDir: string, outDir: string): void {
  mkdirSync(outDir, { recursive: true });

  for (const directoryName of ASSET_DIRECTORIES) {
    const sourceLocation = join(rootDir, directoryName);
    const destinationLocation = join(outDir, directoryName);

    if (existsSync(sourceLocation)) {
      cpSync(sourceLocation, destinationLocation, { recursive: true });
    }
  }
}

/**
 * Main execution routine.
 */
function executeBundlePipeline(): void {
  const rootDir = getWorkspaceRoot();
  const outDir = getOutputDirectory();

  populateOutputs(rootDir, outDir);

  try {
    const dossierBytes = buildDossier(outDir, DOSSIER_CONFIG);
    const dossierFilePath = join(outDir, 'dossier.json');
    
    writeFileSync(dossierFilePath, dossierBytes);
    console.log(`Successfully compiled Pasar Senja hand-in bundle in ${outDir}`);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`Dossier compilation failed: ${errorMessage}`);
    process.exit(1);
  }
}

executeBundlePipeline();
