// backend/server.js

import express from 'express'; 
import cors from 'cors'; 
import { sequelize, Pet, Accessory } from './models/index.js'; 
import petsRouter from './routes/pets.js'; 
import accessoriesRouter from './routes/accessories.js'; 

// Thêm các thư viện Swagger đã cài đặt
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express'; 

const app = express();
app.use(cors());
app.use(express.json());

// --- KHU VỰC CẤU HÌNH SWAGGER ---

// 1. Định nghĩa cấu trúc cơ bản của API
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'PETWIN Trà Vinh API Documentation',
            version: '1.0.0',
            description: 'Tài liệu API cho Website Bán Thú Cưng và Phụ Kiện (Đồ án CNPM)',
        },
        servers: [
            {
                url: 'http://localhost:5000/api', // Endpoint chính của API
            },
        ],
    },
    // Đường dẫn tới các file routes để đọc các comment JSDoc
    apis: ['./routes/*.js'], 
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// --- END CẤU HÌNH SWAGGER ---


// Routes
app.use('/api/pets', petsRouter);
app.use('/api/accessories', accessoriesRouter);

// Endpoint hiển thị giao diện Swagger UI (TRUY CẬP TẠI ĐÂY)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec)); 

// Root
app.get('/', (req, res) => {
    res.json({ message: 'PetWin Backend is running...' });
});

// Initialize DB + seed
async function start() {
    // ... (Giữ nguyên logic khởi động DB và seeding)
    try {
       await sequelize.sync({ force: true }); 
        // ... (Logic seeding)

        const PORT = 5000;
        app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}\n📄 Swagger UI available at http://localhost:${PORT}/api-docs`));
        
    } catch (error) {
        console.error('Lỗi khởi động Server:', error);
    }
}

start();