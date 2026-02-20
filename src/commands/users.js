import { api } from '../lib/api.js';
import chalk from 'chalk';
import ora from 'ora';

export function registerUserCommands(program) {
  const users = program
    .command('users')
    .alias('u')
    .description('Manage Zoom users');

  users
    .command('list')
    .description('List all users')
    .option('--status <status>', 'User status (active, inactive, pending)', 'active')
    .option('--page-size <size>', 'Page size', '30')
    .option('--json', 'Output as JSON')
    .action(async (options) => {
      const spinner = ora('Fetching users...').start();
      try {
        const result = await api.listUsers({
          status: options.status,
          page_size: options.pageSize
        });
        spinner.succeed('Users fetched');

        if (options.json) {
          console.log(JSON.stringify(result, null, 2));
        } else {
          console.log(chalk.cyan(`\nTotal users: ${result.total_records || result.users?.length || 0}\n`));
          result.users?.forEach(user => {
            console.log(chalk.bold(`${user.first_name} ${user.last_name}`));
            console.log(`  Email: ${user.email}`);
            console.log(`  ID: ${user.id}`);
            console.log(`  Type: ${user.type === 1 ? 'Basic' : user.type === 2 ? 'Licensed' : 'On-prem'}`);
            console.log(`  Status: ${user.status}`);
            console.log('');
          });
        }
      } catch (error) {
        spinner.fail('Failed to fetch users');
        console.error(chalk.red(error.message));
        process.exit(1);
      }
    });

  users
    .command('get <userId>')
    .description('Get user details')
    .option('--json', 'Output as JSON')
    .action(async (userId, options) => {
      const spinner = ora('Fetching user...').start();
      try {
        const user = await api.getUser(userId);
        spinner.succeed('User fetched');

        if (options.json) {
          console.log(JSON.stringify(user, null, 2));
        } else {
          console.log(chalk.cyan('\nUser Details:\n'));
          console.log(chalk.bold(`${user.first_name} ${user.last_name}`));
          console.log(`  Email: ${user.email}`);
          console.log(`  ID: ${user.id}`);
          console.log(`  Type: ${user.type === 1 ? 'Basic' : user.type === 2 ? 'Licensed' : 'On-prem'}`);
          console.log(`  Status: ${user.status}`);
          console.log(`  Timezone: ${user.timezone || 'Not set'}`);
          console.log(`  Created: ${user.created_at}`);
        }
      } catch (error) {
        spinner.fail('Failed to fetch user');
        console.error(chalk.red(error.message));
        process.exit(1);
      }
    });
}
