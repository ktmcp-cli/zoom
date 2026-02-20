import { api } from '../lib/api.js';
import chalk from 'chalk';
import ora from 'ora';

export function registerWebinarCommands(program) {
  const webinars = program
    .command('webinars')
    .alias('w')
    .description('Manage Zoom webinars');

  webinars
    .command('list')
    .description('List all webinars')
    .option('--user-id <id>', 'User ID (default: me)', 'me')
    .option('--page-size <size>', 'Page size', '30')
    .option('--json', 'Output as JSON')
    .action(async (options) => {
      const spinner = ora('Fetching webinars...').start();
      try {
        const result = await api.listWebinars(options.userId, {
          page_size: options.pageSize
        });
        spinner.succeed('Webinars fetched');

        if (options.json) {
          console.log(JSON.stringify(result, null, 2));
        } else {
          console.log(chalk.cyan(`\nTotal webinars: ${result.total_records || result.webinars?.length || 0}\n`));
          result.webinars?.forEach(webinar => {
            console.log(chalk.bold(webinar.topic));
            console.log(`  ID: ${webinar.id}`);
            console.log(`  Start: ${webinar.start_time}`);
            console.log(`  Duration: ${webinar.duration} minutes`);
            console.log(`  Join URL: ${chalk.blue(webinar.join_url)}`);
            console.log('');
          });
        }
      } catch (error) {
        spinner.fail('Failed to fetch webinars');
        console.error(chalk.red(error.message));
        process.exit(1);
      }
    });

  webinars
    .command('get <webinarId>')
    .description('Get webinar details')
    .option('--json', 'Output as JSON')
    .action(async (webinarId, options) => {
      const spinner = ora('Fetching webinar...').start();
      try {
        const webinar = await api.getWebinar(webinarId);
        spinner.succeed('Webinar fetched');

        if (options.json) {
          console.log(JSON.stringify(webinar, null, 2));
        } else {
          console.log(chalk.cyan('\nWebinar Details:\n'));
          console.log(chalk.bold(webinar.topic));
          console.log(`  ID: ${webinar.id}`);
          console.log(`  Start: ${webinar.start_time}`);
          console.log(`  Duration: ${webinar.duration} minutes`);
          console.log(`  Join URL: ${chalk.blue(webinar.join_url)}`);
        }
      } catch (error) {
        spinner.fail('Failed to fetch webinar');
        console.error(chalk.red(error.message));
        process.exit(1);
      }
    });
}
