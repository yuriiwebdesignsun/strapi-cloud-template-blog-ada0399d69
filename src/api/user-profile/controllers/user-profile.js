'use strict';

module.exports = {
  async getMe(ctx) {
    const user = ctx.state.user;

    if (!user) {
      return ctx.unauthorized('You must be logged in');
    }

    try {
      const profile = await strapi
        .service('api::user-profile.user-profile')
        .getProfile(user.id);

      return ctx.send(profile);
    } catch (error) {
      return ctx.badRequest(error.message);
    }
  },

  async updateMe(ctx) {
    const user = ctx.state.user;

    if (!user) {
      return ctx.unauthorized('You must be logged in');
    }

    const { name } = ctx.request.body;

    let avatarId;
    if (ctx.request.files && ctx.request.files.avatar) {
      const uploadedFiles = await strapi.plugin('upload').service('upload').upload({
        files: ctx.request.files.avatar,
        data: {
          fileInfo: {
            name: `avatar-${user.id}`,
            alternativeText: `Avatar for user ${user.username}`,
          },
        },
      });

      if (uploadedFiles && uploadedFiles.length > 0) {
        avatarId = uploadedFiles[0].id;
      }
    }

    try {
      const updatedProfile = await strapi
        .service('api::user-profile.user-profile')
        .updateProfile(user.id, {
          name,
          avatar: avatarId || undefined,
        });

      return ctx.send(updatedProfile);
    } catch (error) {
      return ctx.badRequest(error.message);
    }
  },

  async deleteMe(ctx) {
    const user = ctx.state.user;

    if (!user) {
      return ctx.unauthorized('You must be logged in');
    }

    try {
      const result = await strapi
        .service('api::user-profile.user-profile')
        .deleteAccount(user.id);

      return ctx.send(result);
    } catch (error) {
      return ctx.badRequest(error.message);
    }
  },
};
