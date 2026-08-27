# Claude Automation Recommender

This skill analyzes the Donaza website project and recommends Claude Code automation workflows and optimizations.

## Purpose

- Analyze project structure and configuration
- Recommend relevant Claude Code features
- Suggest automation workflows
- Provide setup guidance

## How It Works

When invoked, this skill:

1. **Analyzes Project Configuration**
   - Checks deployment settings (Netlify, Vercel)
   - Reviews project structure
   - Identifies key files

2. **Recommends Automation**
   - Code review automation
   - Deployment workflows
   - Change validation
   - Documentation generation

3. **Suggests Tools & Workflows**
   - Claude Code commands
   - Git workflows
   - Testing strategies
   - Optimization opportunities

## Recommendations for Donaza Website

### Code Quality
- Use `/code-review` to check HTML/CSS/JavaScript
- Set up linting automation with hooks
- Regular code audits before deployment

### Deployment
- Configure deployment automation via `.netlify.toml` or `vercel.json`
- Use Claude Code to manage deployment configurations
- Set up preview environments

### Documentation
- Maintain up-to-date README files
- Keep DEPLOYMENT_GUIDE.md current
- Document any custom configurations

### Development Workflow
1. **Local Development**: Use `/run` to preview changes
2. **Code Review**: Run `/code-review` before commits
3. **Testing**: Validate changes locally
4. **Deployment**: Follow DEPLOYMENT_GUIDE.md instructions

## Automation Opportunities

### Recommended Setups
1. **Pre-commit Validation** - Validate HTML and CSS before commits
2. **Deployment Automation** - Automate deployment to staging/production
3. **Change Tracking** - Track and document website changes
4. **Performance Audits** - Regular website performance checks

### Claude Code Features to Use
- **Hooks** - Automate setup and validation tasks
- **Skills** - Reusable automation workflows
- **Plugins** - Project-specific tooling
- **Code Review** - Automated quality checks

## Getting Started

### First Time Setup
1. Read `DEPLOYMENT_GUIDE.md` for deployment overview
2. Review cloud platform configs (`.netlify.toml`, `vercel.json`)
3. Run `/code-review` to understand current code quality
4. Set up automation hooks as recommended

### Daily Development
1. Use `/run` to preview changes
2. Run `/code-review` before committing
3. Follow deployment guide for releases
4. Update documentation as needed

## Resources

- [Claude Code Documentation](https://code.claude.com/docs)
- [Deployment Guide](../../DEPLOYMENT_GUIDE.md)
- [Project README](#) - See .claude-plugin/CLAUDE.md

## Tips

- Keep cloud configurations in sync with current deployments
- Document any custom automation setup
- Test changes locally before deploying
- Use Claude Code's review features to catch issues early
