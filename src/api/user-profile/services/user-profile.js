'use strict';

module.exports = {
  async getProfile(userId) {
    const user = await strapi.query('plugin::users-permissions.user').findOne({
      where: { id: userId },
      populate: ['avatar', 'role'],
    });

    if (!user) {
      throw new Error('User not found');
    }

    return {
      id: user.id,
      username: user.username,
      email: user.email,
      name: user.name || null,
      avatar: user.avatar || null,
      provider: user.provider,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  },

  async updateProfile(userId, { name, avatar }) {
    const updateData = {};

    if (name !== undefined) {
      updateData.name = name;
    }

    if (avatar !== undefined) {
      updateData.avatar = avatar;
    }

    const updatedUser = await strapi.query('plugin::users-permissions.user').update({
      where: { id: userId },
      data: updateData,
      populate: ['avatar', 'role'],
    });

    return {
      id: updatedUser.id,
      username: updatedUser.username,
      email: updatedUser.email,
      name: updatedUser.name || null,
      avatar: updatedUser.avatar || null,
      provider: updatedUser.provider,
      createdAt: updatedUser.createdAt,
      updatedAt: updatedUser.updatedAt,
    };
  },

  async deleteAccount(userId) {
    await strapi.query('plugin::users-permissions.user').delete({
      where: { id: userId },
    });

    return { message: 'Account deleted successfully' };
  },
};
