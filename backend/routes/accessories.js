// backend/routes/accessories.js

import express from 'express'; // Sửa từ require('express')
import { Accessory } from '../models/index.js'; // Sửa từ require('../models')

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const items = await Accessory.findAll();
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const item = await Accessory.create(req.body);
        res.status(201).json(item);
    } catch (err) {
        // Lỗi Sequelize validation sẽ được bắt ở đây
        res.status(400).json({ error: err.message });
    }
});

// THAY THẾ 'module.exports = router;' BẰNG:
export default router;