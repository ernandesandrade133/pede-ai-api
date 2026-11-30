const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Order = sequelize.define('Order', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  items: { type: DataTypes.JSONB, allowNull: false },
  total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  status: {
    type: DataTypes.ENUM('pendente', 'em_preparo', 'saiu_para_entrega', 'entregue', 'cancelado'),
    defaultValue: 'pendente'
  }
});

module.exports = Order;