# GitHub Actions Artifact Management Demo Script

This script helps you demonstrate the key features of the artifact management demo.

## Quick Demo Steps

### 1. Show Local Development
```bash
# Start the application locally
npm run dev

# Visit http://localhost:3000
# Show the web interface and test the API endpoints
```

### 2. Show Testing
```bash
# Run tests
npm test

# Show test coverage
npm test -- --coverage
```

### 3. Show Build Process
```bash
# Simulate the build process
npm run build

# Show the dist folder contents
ls -la dist/
```

### 4. GitHub Actions Demo (requires GitHub repo)

1. **Push to repository**: 
   - Creates build artifacts
   - Shows artifact retention
   - Demonstrates environment separation

2. **Create Pull Request**:
   - Triggers staging deployment
   - Shows artifact reuse

3. **Merge to main**:
   - Triggers production deployment
   - Uses same artifacts as staging

### 5. Key Points to Highlight

- **Build Once**: Artifacts created in build job
- **Deploy Everywhere**: Same artifacts used for all environments
- **Retention Policies**: Different retention for different artifact types
- **Environment Separation**: Staging vs Production using same code
- **Artifact Versioning**: Build numbers and metadata included

### 6. Files to Show

- `.github/workflows/artifact-demo.yml` - Main workflow
- `.github/workflows/multi-artifact.yml` - Multiple artifact types
- `package.json` - Build scripts
- `src/app.js` - Simple Express app
- `tests/app.test.js` - Test suite

### 7. VS Code Features

- Use Command Palette: `Tasks: Run Task`
- Available tasks:
  - Install Dependencies
  - Run Tests  
  - Start Development Server
  - Start Production Server
  - Build Project

### 8. Debugging

- Press F5 to launch the app in debug mode
- Set breakpoints in `src/app.js`
- Use Debug Console to inspect variables