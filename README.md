# GitHub Actions Artifact Management Demo

A simple Node.js Express application demonstrating GitHub Actions artifact management patterns.

## 🎯 Demo Purpose

This project showcases how to:
- **Build once, deploy everywhere** using GitHub Actions artifacts
- Store and retrieve build outputs between workflow jobs
- Deploy to multiple environments using the same artifacts
- Implement artifact retention and cleanup policies

## 🏗️ Project Structure

```
artifact-management/
├── .github/
│   └── workflows/
│       ├── artifact-demo.yml      # Main artifact workflow
│       └── multi-artifact.yml     # Multiple artifact types demo
├── src/
│   ├── app.js                     # Express application
│   └── public/
│       └── index.html             # Simple frontend
├── tests/
│   └── app.test.js                # Jest tests
├── package.json                   # Dependencies and scripts
└── README.md                      # This file
```

## 🚀 Quick Start

### Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run tests**
   ```bash
   npm test
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Visit the app**
   Open http://localhost:3000 in your browser

### Production Build

```bash
npm run build
npm start
```

## 🔄 GitHub Actions Workflows

### Main Artifact Workflow (`artifact-demo.yml`)

Demonstrates the complete artifact lifecycle:

1. **Build Job**
   - Installs dependencies and runs tests
   - Creates build artifacts with metadata
   - Uploads artifacts with retention policies

2. **Deploy to Staging**
   - Downloads build artifacts
   - Simulates staging deployment
   - Triggers on `develop` branch or PRs

3. **Deploy to Production**
   - Downloads same build artifacts
   - Simulates production deployment
   - Triggers on `main` branch only
   - Creates deployment artifacts

4. **Cleanup Job**
   - Manages artifact lifecycle
   - Cleans up temporary artifacts

### Multi-Artifact Demo (`multi-artifact.yml`)

Shows different artifact types:
- Documentation artifacts
- Log files
- Configuration files
- Cross-job artifact consumption

## 📊 API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /` | App information and build metadata |
| `GET /health` | Health check status |
| `GET /api/info` | Feature information |

## 🎮 Demo Scenarios

### Scenario 1: Basic Artifact Flow
1. Push code to `main` branch
2. Watch build job create artifacts
3. See production deployment use artifacts
4. Check artifact retention in Actions tab

### Scenario 2: Multi-Environment Deployment
1. Create PR against `main`
2. Watch staging deployment from artifacts
3. Merge PR to trigger production deployment
4. Compare both environments using same artifacts

### Scenario 3: Artifact Types
1. Trigger `Multi-Artifact Demo` workflow manually
2. See different artifact types generated
3. Watch consumer job download and use artifacts

## 🛠️ Key Artifact Management Features Demonstrated

- **Artifact Upload/Download**: Store build outputs between jobs
- **Retention Policies**: Configure how long artifacts are kept
- **Environment Separation**: Use same artifacts for different environments
- **Artifact Naming**: Organize artifacts with meaningful names
- **Cross-Job Dependencies**: Share data between workflow jobs
- **Cleanup Strategies**: Manage artifact storage costs

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment mode | `development` |

## 🧪 Testing

Run the test suite:
```bash
npm test                # Run once
npm run test:watch      # Watch mode
```

## 🔍 Monitoring Artifacts

1. Go to your repository's **Actions** tab
2. Click on any workflow run
3. Scroll down to see **Artifacts** section
4. Download artifacts to inspect contents
5. Note retention periods and storage usage

## 💡 Tips for Your Own Projects

- Use descriptive artifact names with version/build numbers
- Set appropriate retention days to manage storage costs
- Include build metadata in artifacts for traceability
- Separate build and deployment concerns using artifacts
- Use environment-specific artifact patterns

## 🤝 Contributing

This is a demo project, but feel free to:
- Add more artifact scenarios
- Improve the workflows
- Enhance the documentation
- Share your own artifact patterns

## 📄 License

MIT License - See LICENSE file for details