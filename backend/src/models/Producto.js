// src/models/Producto.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Producto = sequelize.define('producto', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  precio: {
    type: DataTypes.DECIMAL(15, 3),
    allowNull: false,
  },
  categoria: {
    type: DataTypes.STRING,
    allowNull: false,
  }
}, {
  tableName: 'producto',
  timestamps: true,
});

module.exports = Producto;
