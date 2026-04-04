'use strict';
const {
  Model
} = require('sequelize');
export default(sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  User.init({
    user_name: DataTypes.STRING,
    key_type_id: DataTypes.INTEGER,
    key_link: DataTypes.STRING,
    key_id: DataTypes.STRING,
    source: DataTypes.STRING,
    plan: DataTypes.STRING,
    payment_id: DataTypes.INTEGER,
    payment_acc_name: DataTypes.STRING,
    total_amount: DataTypes.INTEGER,
    start_date: DataTypes.DATE,
    suspended: DataTypes.BOOLEAN,
    remark: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};