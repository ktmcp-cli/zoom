![Banner](banner.svg)

> "Six months ago, everyone was talking about MCPs. And I was like, screw MCPs. Every MCP would be better as a CLI."
>
> — [Peter Steinberger](https://twitter.com/steipete), Founder of OpenClaw
> [Watch on YouTube (~2:39:00)](https://www.youtube.com/@lexfridman) | [Lex Fridman Podcast #491](https://lexfridman.com/peter-steinberger/)

# Zoom CLI

Production-ready command-line interface for the [Zoom API](https://developers.zoom.us/) - Video conferencing and meetings management.

> **⚠️ Unofficial CLI** - This tool is not officially sponsored, endorsed, or maintained by Zoom. It is an independent project built on the public Zoom API. API documentation: https://developers.zoom.us/docs/api/

## Features

- Complete coverage of Zoom API endpoints for meetings, users, webinars, and recordings
- Simple, intuitive command structure
- JSON and pretty-print output formats
- Persistent configuration storage
- Progress indicators for long-running operations

## Why CLI > MCP

### The MCP Problem

Model Context Protocol (MCP) servers introduce unnecessary complexity and failure points for API access:

1. **Extra Infrastructure Layer**: MCP requires running a separate server process
2. **Cognitive Overhead**: Agents must learn MCP-specific schemas on top of API semantics
3. **Debugging Nightmare**: Three layers (AI → MCP → API) instead of two (AI → API)
4. **Limited Flexibility**: MCP servers implement subsets of API features
5. **Maintenance Burden**: Every API change requires updating MCP server and docs

### The CLI Advantage

1. **Zero Runtime Dependencies**: No server process to manage
2. **Direct API Access**: One hop from agent to API
3. **Human + AI Usable**: Same tool works for developers and agents
4. **Self-Documenting**: Built-in `--help` text
5. **Composable**: Standard I/O piping and scripting
6. **Better Errors**: Direct API error messages
7. **Instant Debugging**: `--json` flag for exact API responses

## Installation

```bash
npm install -g @ktmcp-cli/zoom
```

Or install locally:

```bash
cd zoom
npm install
npm link
```

## Configuration

### Set API Key

Get your API credentials from https://marketplace.zoom.us/

```bash
zoom config set apiKey YOUR_API_KEY_HERE
```

### Environment Variables

Alternatively, use environment variables:

```bash
export ZOOM_API_KEY=your_api_key_here
export ZOOM_BASE_URL=https://api.zoom.us/v2  # Optional
```

### View Configuration

```bash
# Show all config
zoom config list

# Get specific value
zoom config get apiKey
```

## Usage

### Meetings

```bash
# List meetings
zoom meetings list

# Get meeting details
zoom meetings get 123456789

# Create instant meeting
zoom meetings create --topic "Quick Standup" --duration 30

# Create scheduled meeting
zoom meetings create --topic "Team Review" --start-time "2026-02-25T10:00:00Z" --duration 60

# Delete meeting
zoom meetings delete 123456789
```

### Users

```bash
# List users
zoom users list

# Get user details
zoom users get user@example.com

# Filter by status
zoom users list --status active
```

### Webinars

```bash
# List webinars
zoom webinars list

# Get webinar details
zoom webinars get 123456789
```

### Recordings

```bash
# List recordings
zoom recordings list

# Get recordings for specific meeting
zoom recordings get 123456789

# Filter by date range
zoom recordings list --from 2026-01-01 --to 2026-02-20
```

## JSON Output

All commands support `--json` flag for machine-readable output:

```bash
zoom meetings list --json
zoom users get me --json
```

## Examples

### AI Agent Use Case

```bash
# Create meeting and extract join URL
MEETING=$(zoom meetings create --topic "Client Demo" --duration 45 --json)
JOIN_URL=$(echo $MEETING | jq -r '.join_url')
echo "Join here: $JOIN_URL"

# List today's meetings
zoom meetings list --type upcoming --json | jq '.meetings[] | {topic, start_time, join_url}'
```

### Automation Scripts

```bash
#!/bin/bash
# Create daily standup meeting
zoom meetings create \
  --topic "Daily Standup" \
  --start-time "$(date -u -d 'tomorrow 9:00' +%Y-%m-%dT%H:%M:%SZ)" \
  --duration 15 \
  --json
```

## Error Handling

The CLI provides clear error messages:

```bash
$ zoom meetings list
Error: API key not configured. Run: zoom config set apiKey YOUR_KEY

$ zoom meetings get invalid_id
Error: Zoom API Error: 404 - Meeting not found
```

## Development

```bash
# Clone the repository
git clone https://github.com/ktmcp-cli/zoom.git
cd zoom

# Install dependencies
npm install

# Run locally
node bin/zoom.js --help

# Test commands
node bin/zoom.js config set apiKey test_key
node bin/zoom.js meetings list
```

## License

MIT License - see LICENSE file for details.

## Links

- **Website**: https://killthemcp.com/zoom-cli
- **GitHub**: https://github.com/ktmcp-cli/zoom
- **npm**: https://www.npmjs.com/package/@ktmcp-cli/zoom
- **Zoom API Docs**: https://developers.zoom.us/docs/api/
