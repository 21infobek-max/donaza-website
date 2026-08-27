# Donaza Website - Claude Code Setup

This plugin sets up Claude Code for the Donaza website project, providing automation recommendations and development tooling.

## Project Structure

- **index.html** - Main website entry point
- **DEPLOYMENT_GUIDE.md** - Deployment instructions for Netlify and Vercel
- **.netlify.toml** - Netlify configuration
- **vercel.json** - Vercel configuration

## Key Files

### Deployment Configuration
- `.netlify.toml` - Netlify build and deployment settings
- `vercel.json` - Vercel platform configuration

### Documentation
- `DEPLOYMENT_GUIDE.md` - Complete deployment guide for cloud platforms
- `index.html` - HTML source (15KB, self-contained)

## Development Workflow

### Local Development
1. Open `index.html` in a browser to preview the website
2. Edit HTML/CSS/JavaScript directly in `index.html`
3. Test changes locally before deploying

### Deployment
- **Netlify**: Connected via `.netlify.toml`
- **Vercel**: Connected via `vercel.json`
- See `DEPLOYMENT_GUIDE.md` for detailed instructions

## Claude Code Integration

### Recommended Tools
- **Code Review**: Use `/code-review` for HTML/CSS changes
- **Run Preview**: Use `/run` to preview website changes
- **Deployment**: Refer to deployment guides in DEPLOYMENT_GUIDE.md

### Automation Opportunities
- Automated HTML validation
- CSS linting and optimization
- Deployment automation
- Change tracking and versioning

## Hooks

### Session Start
When Claude Code opens this project, the plugin automatically:
1. Loads project documentation
2. Suggests relevant development commands
3. Sets up recommended Claude Code settings

## Quick Commands

```bash
# View deployment guide
cat DEPLOYMENT_GUIDE.md

# Check Netlify config
cat .netlify.toml

# Check Vercel config
cat vercel.json
```

## Resources

- [Claude Code Documentation](https://code.claude.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [Vercel Documentation](https://vercel.com/docs)
- [HTML Specification](https://html.spec.whatwg.org)

## Next Steps

1. Review the `DEPLOYMENT_GUIDE.md` for deployment instructions
2. Run `/code-review` to analyze the current codebase
3. Use Claude Code's run command to preview changes
4. Deploy using either Netlify or Vercel
