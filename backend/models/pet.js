// backend/models/pet.js

import { DataTypes } from 'sequelize';

// PHẢI SỬ DỤNG 'export default'
export default (sequelize) => { 
    const Pet = sequelize.define('Pet', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        name: { type: DataTypes.STRING(100), allowNull: false },
        price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
        description: { type: DataTypes.TEXT, allowNull: true },
        image: { type: DataTypes.STRING(255), allowNull: true },
        species: { type: DataTypes.STRING(50), allowNull: true },
        breed: { type: DataTypes.STRING(100), allowNull: true },
        age: { type: DataTypes.INTEGER, allowNull: true },
    }, {
        tableName: 'pets',
        timestamps: false
    });
    return Pet;
};