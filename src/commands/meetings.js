import { api } from '../lib/api.js';
import chalk from 'chalk';
import ora from 'ora';

export function registerMeetingCommands(program) {
  const meetings = program
    .command('meetings')
    .alias('m')
    .description('Manage Zoom meetings');

  meetings
    .command('list')
    .description('List all meetings')
    .option('--user-id <id>', 'User ID (default: me)', 'me')
    .option('--type <type>', 'Meeting type (scheduled, live, upcoming)', 'scheduled')
    .option('--page-size <size>', 'Page size', '30')
    .option('--json', 'Output as JSON')
    .action(async (options) => {
      const spinner = ora('Fetching meetings...').start();
      try {
        const result = await api.listMeetings(options.userId, {
          type: options.type,
          page_size: options.pageSize
        });
        spinner.succeed('Meetings fetched');

        if (options.json) {
          console.log(JSON.stringify(result, null, 2));
        } else {
          console.log(chalk.cyan(`\nTotal meetings: ${result.total_records || result.meetings?.length || 0}\n`));
          result.meetings?.forEach(meeting => {
            console.log(chalk.bold(meeting.topic));
            console.log(`  ID: ${meeting.id}`);
            console.log(`  Start: ${meeting.start_time || 'Not scheduled'}`);
            console.log(`  Duration: ${meeting.duration} minutes`);
            console.log(`  Join URL: ${chalk.blue(meeting.join_url)}`);
            console.log('');
          });
        }
      } catch (error) {
        spinner.fail('Failed to fetch meetings');
        console.error(chalk.red(error.message));
        process.exit(1);
      }
    });

  meetings
    .command('get <meetingId>')
    .description('Get meeting details')
    .option('--json', 'Output as JSON')
    .action(async (meetingId, options) => {
      const spinner = ora('Fetching meeting...').start();
      try {
        const meeting = await api.getMeeting(meetingId);
        spinner.succeed('Meeting fetched');

        if (options.json) {
          console.log(JSON.stringify(meeting, null, 2));
        } else {
          console.log(chalk.cyan('\nMeeting Details:\n'));
          console.log(chalk.bold(meeting.topic));
          console.log(`  ID: ${meeting.id}`);
          console.log(`  Start: ${meeting.start_time || 'Not scheduled'}`);
          console.log(`  Duration: ${meeting.duration} minutes`);
          console.log(`  Join URL: ${chalk.blue(meeting.join_url)}`);
          console.log(`  Password: ${meeting.password || 'None'}`);
        }
      } catch (error) {
        spinner.fail('Failed to fetch meeting');
        console.error(chalk.red(error.message));
        process.exit(1);
      }
    });

  meetings
    .command('create')
    .description('Create a new meeting')
    .option('--topic <topic>', 'Meeting topic', 'Quick Meeting')
    .option('--duration <minutes>', 'Duration in minutes', '60')
    .option('--start-time <time>', 'Start time (ISO 8601)')
    .option('--password <password>', 'Meeting password')
    .option('--json', 'Output as JSON')
    .action(async (options) => {
      const spinner = ora('Creating meeting...').start();
      try {
        const meetingData = {
          topic: options.topic,
          type: options.startTime ? 2 : 1, // 1=instant, 2=scheduled
          duration: parseInt(options.duration),
          settings: {
            host_video: true,
            participant_video: true,
            join_before_host: false,
            mute_upon_entry: false
          }
        };

        if (options.startTime) {
          meetingData.start_time = options.startTime;
        }

        if (options.password) {
          meetingData.password = options.password;
        }

        const meeting = await api.createMeeting('me', meetingData);
        spinner.succeed('Meeting created');

        if (options.json) {
          console.log(JSON.stringify(meeting, null, 2));
        } else {
          console.log(chalk.green('\n✓ Meeting created successfully!\n'));
          console.log(chalk.bold(meeting.topic));
          console.log(`  ID: ${meeting.id}`);
          console.log(`  Start: ${meeting.start_time || 'Instant meeting'}`);
          console.log(`  Duration: ${meeting.duration} minutes`);
          console.log(`  Join URL: ${chalk.blue(meeting.join_url)}`);
          console.log(`  Password: ${meeting.password || 'None'}`);
        }
      } catch (error) {
        spinner.fail('Failed to create meeting');
        console.error(chalk.red(error.message));
        process.exit(1);
      }
    });

  meetings
    .command('delete <meetingId>')
    .description('Delete a meeting')
    .action(async (meetingId) => {
      const spinner = ora('Deleting meeting...').start();
      try {
        await api.deleteMeeting(meetingId);
        spinner.succeed(chalk.green(`✓ Meeting ${meetingId} deleted`));
      } catch (error) {
        spinner.fail('Failed to delete meeting');
        console.error(chalk.red(error.message));
        process.exit(1);
      }
    });
}
