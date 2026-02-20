import { api } from '../lib/api.js';
import chalk from 'chalk';
import ora from 'ora';

export function registerRecordingCommands(program) {
  const recordings = program
    .command('recordings')
    .alias('r')
    .description('Manage Zoom recordings');

  recordings
    .command('list')
    .description('List all recordings')
    .option('--user-id <id>', 'User ID (default: me)', 'me')
    .option('--from <date>', 'From date (YYYY-MM-DD)')
    .option('--to <date>', 'To date (YYYY-MM-DD)')
    .option('--json', 'Output as JSON')
    .action(async (options) => {
      const spinner = ora('Fetching recordings...').start();
      try {
        const params = {};
        if (options.from) params.from = options.from;
        if (options.to) params.to = options.to;

        const result = await api.listRecordings(options.userId, params);
        spinner.succeed('Recordings fetched');

        if (options.json) {
          console.log(JSON.stringify(result, null, 2));
        } else {
          const meetings = result.meetings || [];
          console.log(chalk.cyan(`\nTotal recordings: ${meetings.length}\n`));
          meetings.forEach(meeting => {
            console.log(chalk.bold(meeting.topic));
            console.log(`  Meeting ID: ${meeting.id}`);
            console.log(`  Start: ${meeting.start_time}`);
            console.log(`  Duration: ${meeting.duration} minutes`);
            console.log(`  Recording count: ${meeting.recording_count || 0}`);
            console.log('');
          });
        }
      } catch (error) {
        spinner.fail('Failed to fetch recordings');
        console.error(chalk.red(error.message));
        process.exit(1);
      }
    });

  recordings
    .command('get <meetingId>')
    .description('Get recordings for a meeting')
    .option('--json', 'Output as JSON')
    .action(async (meetingId, options) => {
      const spinner = ora('Fetching recordings...').start();
      try {
        const result = await api.getMeetingRecordings(meetingId);
        spinner.succeed('Recordings fetched');

        if (options.json) {
          console.log(JSON.stringify(result, null, 2));
        } else {
          console.log(chalk.cyan('\nMeeting Recordings:\n'));
          result.recording_files?.forEach(file => {
            console.log(chalk.bold(file.recording_type));
            console.log(`  File type: ${file.file_type}`);
            console.log(`  Size: ${(file.file_size / 1024 / 1024).toFixed(2)} MB`);
            console.log(`  Download: ${chalk.blue(file.download_url)}`);
            console.log('');
          });
        }
      } catch (error) {
        spinner.fail('Failed to fetch recordings');
        console.error(chalk.red(error.message));
        process.exit(1);
      }
    });
}
