'use strict';
/** @type {import('sequelize-cli').Migration} */
export default{
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Users', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      user_name: {
        type: Sequelize.STRING
      },
      key_type_id: {
        type: Sequelize.INTEGER
      },
      key_link: {
        type: Sequelize.STRING
      },
      key_id: {
        type: Sequelize.STRING
      },
      source: {
        type: Sequelize.STRING
      },
      plan: {
        type: Sequelize.STRING
      },
      payment_id: {
        type: Sequelize.INTEGER
      },
      payment_acc_name: {
        type: Sequelize.STRING
      },
      total_amount: {
        type: Sequelize.BIGINT
      },
      start_date: {
        type: Sequelize.DATE
      },
      suspended: {
        type: Sequelize.BOOLEAN
      },
      remark: {
        type: Sequelize.TEXT
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Users');
  }
};