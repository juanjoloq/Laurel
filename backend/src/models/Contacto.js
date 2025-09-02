const { DataTypes } = require('sequelize');
const  sequelize  = require('../config/database')

const Contacto = sequelize.define('contacto',{
    Nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    Correo: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    Mensaje: {
        type: DataTypes.STRING,
        allowNull: false,
    }
}, {
    tableName: 'contacto',
    timestamps: true,
}
);

module.exports = Contacto;