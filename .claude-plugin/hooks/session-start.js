/**
 * Session Start Hook for Donaza Website
 *
 * This hook runs when Claude Code opens this project and provides
 * initialization recommendations and automation setup.
 */

module.exports = async (context) => {
  const suggestions = [];

  // Check for deployment configuration
  const hasNetlify = context.fileExists('.netlify.toml');
  const hasVercel = context.fileExists('vercel.json');

  if (hasNetlify || hasVercel) {
    suggestions.push({
      type: 'info',
      title: 'Cloud Deployment Configured',
      message: `This project is configured for ${
        hasNetlify ? 'Netlify' : ''
      }${hasNetlify && hasVercel ? ' and ' : ''}${
        hasVercel ? 'Vercel' : ''
      }. Check DEPLOYMENT_GUIDE.md for deployment instructions.`,
      action: 'cat DEPLOYMENT_GUIDE.md'
    });
  }

  // Suggest code review
  suggestions.push({
    type: 'tip',
    title: 'Code Review Available',
    message: 'Run `/code-review` to analyze the website code for quality and optimization opportunities.',
    action: '/code-review'
  });

  // Suggest running the website
  suggestions.push({
    type: 'tip',
    title: 'Preview Website',
    message: 'Use `/run` to start a local server and preview the website in your browser.',
    action: '/run'
  });

  // Check for automation opportunities
  suggestions.push({
    type: 'suggestion',
    title: 'Automation Recommender Available',
    message: 'Use `/claude-automation-recommender` to get recommendations for setting up Claude Code automation.',
    action: '/claude-automation-recommender'
  });

  return {
    suggestions: suggestions,
    metadata: {
      projectType: 'website',
      deploymentTargets: ['netlify', 'vercel'],
      mainFile: 'index.html'
    }
  };
};
