# Zoom CLI - Agent Guide

This guide helps AI agents effectively use the Zoom CLI.

## Quick Start

```bash
# Configure API key
zoom config set apiKey YOUR_KEY

# List meetings
zoom meetings list

# Create meeting
zoom meetings create --topic "Meeting Title" --duration 60

# Get meeting details
zoom meetings get MEETING_ID
```

## Common Commands

### Meetings

- `zoom meetings list` - List all meetings
- `zoom meetings get <id>` - Get meeting details
- `zoom meetings create --topic "Title" --duration 60` - Create meeting
- `zoom meetings delete <id>` - Delete meeting

### Users

- `zoom users list` - List all users
- `zoom users get <userId>` - Get user details

### Webinars

- `zoom webinars list` - List webinars
- `zoom webinars get <id>` - Get webinar details

### Recordings

- `zoom recordings list` - List recordings
- `zoom recordings get <meetingId>` - Get meeting recordings

## JSON Output

All commands support `--json` flag:

```bash
zoom meetings list --json
zoom users get me --json
```

## Error Handling

Check exit codes:
- 0 = success
- 1 = error

Parse error messages from stderr.

## Configuration

Config stored at: `~/.config/ktmcp-zoom/config.json`

Required settings:
- `apiKey` - Zoom API key/JWT token

Optional:
- `baseURL` - API base URL (default: https://api.zoom.us/v2)

## Tips

1. Always use `--json` for programmatic access
2. Use `jq` to parse JSON responses
3. Check for null values in optional fields
4. Handle rate limiting (429 errors) with retries
5. Store meeting IDs for later reference
