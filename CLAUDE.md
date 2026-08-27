# Donaza Website

A modern website with cloud deployment configuration for Netlify and Vercel.

## 📋 Project Overview

This project contains a self-contained HTML website with cloud-native deployment configurations. It's optimized for rapid development and deployment to multiple cloud platforms.

### Key Features
- Single-file HTML application (self-contained CSS/JavaScript)
- Netlify deployment ready (`.netlify.toml`)
- Vercel deployment ready (`vercel.json`)
- Claude Code integration with automation recommendations

## 🗂️ Project Structure

```
donaza-website/
├── index.html                  # Main website (15KB, self-contained)
├── DEPLOYMENT_GUIDE.md        # Cloud deployment instructions
├── .netlify.toml              # Netlify configuration
├── vercel.json                # Vercel configuration
├── .claude-plugin/            # Claude Code plugin
│   ├── plugin.json            # Plugin metadata
│   ├── CLAUDE.md              # Plugin documentation
│   ├── hooks/                 # Automation hooks
│   └── resources/             # Resource manifest
├── skills/                    # Reusable skills
│   └── claude-automation-recommender/
└── .claude/
    └── settings.json          # Claude Code configuration
```

## 🚀 Quick Start

### Local Development
1. **Preview the website**:
   ```bash
   /run
   ```
   This opens the website in a local browser for testing.

### Code Review
1. **Analyze code quality**:
   ```bash
   /code-review
   ```
   Reviews HTML/CSS/JavaScript for quality and optimization.

### Get Automation Recommendations
1. **Run automation recommender**:
   ```bash
   /claude-automation-recommender
   ```
   Provides workflow and automation setup recommendations.

## 📦 Deployment

### Netlify Deployment
Configuration: `.netlify.toml`

Features:
- Automatic builds and deployment
- Environment variable support
- Preview deployments
- Analytics and monitoring

### Vercel Deployment
Configuration: `vercel.json`

Features:
- Zero-config deployment
- Edge functions support
- Built-in analytics
- Git integration

For detailed deployment instructions, see **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)**

## 🔧 Development Workflow

### 1. Make Changes
Edit `index.html` directly (all CSS and JavaScript are embedded).

### 2. Preview Changes
```bash
/run
```
Opens a local preview in your browser.

### 3. Review Code
```bash
/code-review
```
Analyzes changes for quality and optimization.

### 4. Commit Changes
```bash
git add index.html
git commit -m "Your changes"
```

### 5. Deploy
Push to your repository and follow the deployment guide for your cloud platform.

## 🛠️ Claude Code Features

This project is fully integrated with Claude Code:

### Plugins
- **Donaza Website Setup Plugin** - Sets up development environment automatically

### Skills
- **Claude Automation Recommender** - Recommends workflows and optimizations

### Hooks
- **Session Start** - Provides recommendations when opening the project

### Available Commands
- `/run` - Preview website in browser
- `/code-review` - Analyze code quality
- `/claude-automation-recommender` - Get automation recommendations

## 📝 Technologies Used

- **HTML5** - Structure and content
- **CSS3** - Styling and responsive design
- **JavaScript** - Interactivity
- **Netlify** - Deployment platform
- **Vercel** - Deployment platform

## 🔗 Resources

- [Deployment Guide](DEPLOYMENT_GUIDE.md) - Complete deployment instructions
- [Claude Code Documentation](https://code.claude.com/docs)
- [Claude Code Plugins](https://code.claude.com/docs/plugins)
- [Netlify Documentation](https://docs.netlify.com)
- [Vercel Documentation](https://vercel.com/docs)

## 📋 Plugin Documentation

For detailed plugin setup information, see:
- [Plugin Overview](.claude-plugin/CLAUDE.md)
- [Plugin Configuration](.claude-plugin/plugin.json)
- [Automation Recommender Skill](skills/claude-automation-recommender/SKILL.md)

## 🎯 Next Steps

1. ✅ Review the project structure
2. ✅ Run `/code-review` to analyze current code
3. ✅ Use `/run` to preview changes
4. ✅ Follow [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for deployment
5. ✅ Use Claude Code commands for development automation

## 📞 Support

For issues or questions:
1. Check the [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)
2. Review [Claude Code Documentation](https://code.claude.com/docs)
3. Consult cloud platform documentation (Netlify or Vercel)

---

**Setup Date**: August 27, 2026  
**Claude Code Version**: Latest  
**Plugin Version**: 1.0.0
