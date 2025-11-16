// backend/models/accessory.js

import { DataTypes } from 'sequelize';

// PHẢI SỬ DỤNG 'export default'
export default (sequelize) => { 
    const Accessory = sequelize.define('Accessory', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        name: { type: DataTypes.STRING(100), allowNull: false },
        price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
        description: { type: DataTypes.TEXT, allowNull: true },
        image: { type: DataTypes.STRING(255), allowNull: true },
    }, {
        tableName: 'accessories',
        timestamps: false 
    });

    return Accessory;
};