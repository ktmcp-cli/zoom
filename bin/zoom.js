#!/usr/bin/env node

/**
 * Zoom CLI - Main Entry Point
 *
 * Production-ready CLI for Zoom API
 * Video conferencing and meetings management
 */

import { Command } from 'commander';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import chalk from 'chalk';

// Import command modules
import { registerMeetingCommands } from '../src/commands/meetings.js';
import { registerUserCommands } from '../src/commands/users.js';
import { registerWebinarCommands } from '../src/commands/webinars.js';
import { registerRecordingCommands } from '../src/commands/recordings.js';
import { registerConfigCommands } from '../src/commands/config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load package.json
const packageJson = JSON.parse(
  readFileSync(join(__dirname, '../package.json'), 'utf-8')
);

const program = new Command();

// Configure main program
program
  .name('zoom')
  .description(chalk.cyan('Zoom API CLI - Video conferencing and meetings management'))
  .version(packageJson.version, '-v, --version', 'output the current version')
  .addHelpText('after', `
${chalk.bold('Examples:')}
  $ zoom config set apiKey <your-api-key>
  $ zoom meetings list
  $ zoom meetings create --topic "Team Standup" --duration 30
  $ zoom users list
  $ zoom recordings list

${chalk.bold('API Documentation:')}
  ${chalk.blue('https://developers.zoom.us/docs/api/')}

${chalk.bold('Get API Credentials:')}
  ${chalk.blue('https://marketplace.zoom.us/')}
`);

// Register all command modules
registerConfigCommands(program);
registerMeetingCommands(program);
registerUserCommands(program);
registerWebinarCommands(program);
registerRecordingCommands(program);

// Global error handler
process.on('unhandledRejection', (error) => {
  console.error(chalk.red('Unhandled error:'), error);
  process.exit(1);
});

// Parse command line arguments
program.parse(process.argv);
