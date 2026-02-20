'use strict';

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/user-profile/me',
      handler: 'user-profile.getMe',
      config: {
        prefix: '',
        policies: [],
      },
    },
    {
      method: 'PUT',
      path: '/user-profile/me',
      handler: 'user-profile.updateMe',
      config: {
        prefix: '',
        policies: [],
      },
    },
    {
      method: 'DELETE',
      path: '/user-profile/me',
      handler: 'user-profile.deleteMe',
      config: {
        prefix: '',
        policies: [],
      },
    },
  ],
};
