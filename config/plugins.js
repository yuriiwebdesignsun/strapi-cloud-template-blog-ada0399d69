module.exports = ({ env }) => ({
  'users-permissions': {
    config: {
      jwt: {
        expiresIn: '7d',
      },
      register: {
        allowedFields: ['name'],
      },
      providers: {
        google: {
          enabled: env.bool('GOOGLE_AUTH_ENABLED', false),
          icon: 'google',
          key: env('GOOGLE_CLIENT_ID', ''),
          secret: env('GOOGLE_CLIENT_SECRET', ''),
          callbackURL: '/api/connect/google/callback',
          scope: ['email', 'profile'],
        },
        facebook: {
          enabled: env.bool('FACEBOOK_AUTH_ENABLED', false),
          icon: 'facebook',
          key: env('FACEBOOK_APP_ID', ''),
          secret: env('FACEBOOK_APP_SECRET', ''),
          callbackURL: '/api/connect/facebook/callback',
          scope: ['email'],
        },
        github: {
          enabled: env.bool('GITHUB_AUTH_ENABLED', false),
          icon: 'github',
          key: env('GITHUB_CLIENT_ID', ''),
          secret: env('GITHUB_CLIENT_SECRET', ''),
          callbackURL: '/api/connect/github/callback',
          scope: ['user', 'user:email'],
        },
      },
    },
  },
});
