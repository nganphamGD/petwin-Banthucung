// backend/models/index.js (Sử dụng ES Module)

import { Sequelize, DataTypes } from 'sequelize'; // Cần import DataTypes ở đây hoặc trong model file
import path from 'path';
import { fileURLToPath } from 'url';

// Helper để lấy __dirname trong môi trường ES Module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1. Khởi tạo Sequelize
const sequelize = new Sequelize({
    dialect: 'sqlite',
    // Đường dẫn tuyệt đối đến file database
    storage: path.join(__dirname, '..', 'db', 'petwin.sqlite'), 
    logging: false
});

// 2. Định nghĩa Models (Phải import bằng cú pháp ES Module)
import definePetModel from './pet.js';
import defineAccessoryModel from './accessory.js';

// Các hàm này sẽ nhận instance sequelize để định nghĩa bảng
const Pet = definePetModel(sequelize);
const Accessory = defineAccessoryModel(sequelize);

// 3. Đồng bộ hóa DB (Sẽ tự động tạo file petwin.sqlite và các bảng)
async function initializeDatabase() {
    try {
        await sequelize.authenticate();
        console.log('✅ Kết nối SQLite đã thiết lập thành công.');

        // Tạo bảng (nếu chưa có)
        await sequelize.sync({ alter: true }); 
        console.log('✅ Database đã được đồng bộ hóa.');
    } catch (error) {
        console.error('LỖI KHỞI TẠO DATABASE:', error);
    }
}
initializeDatabase(); 

// 4. Export các đối tượng (Quan trọng: phải dùng export)
export {
    sequelize,
    Pet,
    Accessory
};