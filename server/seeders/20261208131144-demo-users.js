'use strict';

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('users', [{
      name: 'Aji',
      email: 'aji@gmail.com',
      password_hash: '$2b$10$contohHashBcryptYangPanjang...',
      created_at: new Date(),
      updated_at: new Date()
    }]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', {
      email: 'aji@gmail.com'
    }, {});
  }
};