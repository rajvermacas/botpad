# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Microsoft Teams AI Agent application built with the Teams AI Library. It provides an AI-powered chatbot that can chat with users and manage tasks through natural language interactions in Microsoft Teams.

## Architecture

### Core Components

1. **Entry Point** (`src/index.ts`): Express server listening on port 3978, handles `/api/messages` endpoint
2. **Bot Adapter** (`src/adapter.ts`): Configures BotFrameworkAdapter with Teams-specific settings
3. **Application Logic** (`src/app/app.ts`): Main AI application using Teams AI Library with:
   - OpenAI model integration (GPT-4.1 by default)
   - ActionPlanner for handling user intents
   - Memory storage for conversation state
   - Feedback loop support

4. **AI Actions** (`src/app/actions.ts`): Implements `createTask` and `deleteTask` actions
5. **Turn State** (`src/app/turnState.ts`): Defines application state including tasks
6. **Prompts** (`src/prompts/planner/`): Contains AI prompt configuration and actions definition

### Key Dependencies

- `@microsoft/teams-ai`: Teams AI Library for bot development
- `botbuilder`: Microsoft Bot Framework SDK
- `express`: Web server framework
- OpenAI API for language model integration

## Development Commands

```bash
# Install dependencies
npm install

# Build TypeScript and copy prompts
npm run build

# Start development server with hot reload (port 9239 for debugging)
npm run dev

# Start production server
npm start

# Run with Teams Toolkit local debugging
npm run dev:teamsfx

# Run with Teams Toolkit playground
npm run dev:teamsfx:testtool

# Launch Teams App Tester
npm run dev:teamsfx:launch-testtool
```

## Environment Configuration

Environment variables are stored in `env/` directory:
- `.env.playground.user`: Add `SECRET_OPENAI_API_KEY=<your-key>` for local development
- `.env.local.user`: Local debugging configuration
- `.env.dev.user`: Development environment configuration

Required environment variables:
- `OPENAI_API_KEY` or `SECRET_OPENAI_API_KEY`: OpenAI API key
- `BOT_ID`: Microsoft App ID for bot
- `BOT_PASSWORD`: Microsoft App Password
- `BOT_TYPE`: Bot application type
- `BOT_TENANT_ID`: Azure tenant ID

## Teams Toolkit Integration

The project uses Microsoft 365 Agents Toolkit (Teams Toolkit) for provisioning and deployment:
- `m365agents.yml`: Main project configuration
- `m365agents.local.yml`: Local debugging overrides
- `m365agents.playground.yml`: Playground testing overrides

Key operations:
- `teamsapp provision`: Create Teams app and Azure resources
- `teamsapp deploy`: Build and deploy to Azure App Service
- `teamsapp publish`: Publish to Teams Admin Center

## Adding New AI Actions

1. Define action parameters interface in `src/app/actions.ts`
2. Implement action function with signature: `(context, state, parameters) => Promise<string>`
3. Register action in `src/app/app.ts`: `app.ai.action("actionName", actionFunction)`
4. Update prompt actions in `src/prompts/planner/actions.json`

## Project Structure Conventions

- TypeScript configuration targets ES2017 with CommonJS modules
- Build output goes to `lib/` directory
- Prompts must be copied from `src/prompts` to `lib/src/prompts` during build
- Use absolute imports from project root where possible
- Follow existing patterns for state management and action implementation

## Testing Approach

Currently no test framework is configured. When implementing tests:
1. Add test framework to package.json (e.g., Jest, Mocha)
2. Create test files alongside source files or in a `tests/` directory
3. Update npm scripts to include test commands

## Debugging

- Debug port: 9239 (configured in npm run dev)
- VS Code launch configurations available in `.vscode/`
- Use Teams App Tester for local testing without full Teams deployment