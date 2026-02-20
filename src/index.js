import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { getConfig, setConfig } from './config.js';
import * as api from './api.js';

const program = new Command();

program
  .name('zoom')
  .description('CLI for Zoom API')
  .version('1.0.0');

// Config command
const config = program.command('config');
config.command('set')
  .description('Set configuration values')
  .option('--api-key <key>', 'API key')
  .option('--base-url <url>', 'Base API URL')
  .action((opts) => {
    if (opts.apiKey) { setConfig('apiKey', opts.apiKey); console.log(chalk.green('✓ API key saved')); }
    if (opts.baseUrl) { setConfig('baseUrl', opts.baseUrl); console.log(chalk.green('✓ Base URL saved')); }
  });

config.command('get')
  .description('Show current configuration')
  .action(() => {
    const key = getConfig('apiKey');
    const url = getConfig('baseUrl');
    console.log(chalk.bold('Current Configuration:'));
    console.log(`  API Key: ${key ? chalk.green('***' + key.slice(-4)) : chalk.red('not set')}`);
    console.log(`  Base URL: ${url || chalk.yellow('using default')}`);
  });

// List command example
program.command('list')
  .description('List resources')
  .action(async () => {
    const spinner = ora('Fetching resources...').start();
    try {
      const result = await api.listResources();
      spinner.succeed('Resources retrieved');
      console.log(JSON.stringify(result, null, 2));
    } catch (e) {
      spinner.fail(chalk.red(e.response?.data?.message || e.message));
    }
  });

program.parse();
