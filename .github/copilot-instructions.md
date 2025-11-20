# GitHub Actions Artifact Management Demo

This project demonstrates GitHub Actions artifact management with a simple Node.js Express application. The demo shows how to build once and deploy to multiple environments using artifacts.

## Key Features Demonstrated
- Build artifacts in one job
- Store and download artifacts between jobs
- Deploy to different environments using the same artifacts
- Artifact retention and cleanup policies

## Project Structure
- Simple Express.js web application (`src/app.js`)
- Unit tests with Jest (`tests/app.test.js`)
- GitHub Actions workflows for CI/CD (`.github/workflows/`)
- Multiple deployment environments (staging, production)
- VS Code tasks and launch configurations

## Available Commands
- `npm install` - Install dependencies
- `npm test` - Run test suite
- `npm run dev` - Start development server with auto-reload
- `npm start` - Start production server
- `npm run build` - Build application for deployment

## Demo Workflow
1. Code is pushed to repository
2. Build job creates application artifacts
3. Test job downloads artifacts and runs tests
4. Deploy jobs use artifacts for environment-specific deployments

## Quick Start
1. Run `npm install` to install dependencies
2. Run `npm test` to verify everything works
3. Run `npm run dev` to start development server
4. Visit http://localhost:3000 to see the demo app
5. Use VS Code tasks (Ctrl+Shift+P > Tasks: Run Task) for common operations

This demo is ready to present and shows all key GitHub Actions artifact management concepts.