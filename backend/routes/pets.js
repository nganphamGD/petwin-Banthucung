// backend/routes/pets.js

import express from 'express';
import { Pet } from '../models/index.js'; 

const router = express.Router();

// ... (các định tuyến GET, POST, v.v. của Pet)

// THAY THẾ 'module.exports = router;' (nếu có) BẰNG:
export default router;