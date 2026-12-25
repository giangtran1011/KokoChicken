module.exports = {
  root: true,
  rules: {
    'no-restricted-imports': ['error', {
      patterns: [{
        group: ['**/lib/supabase*'],
        message: 'Chỉ tầng Data Access (src/features/*/api/*) được phép import Supabase client!'
      }]
    }]
  }
};
