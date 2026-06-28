import express from 'express';
import {
    getAllProducts,
    getProductById,
    createProduct,
    deleteProduct,
    updateProduct
} from '../controllers/productController.js';

const router = express.Router();
import Product from '../models/Product.js';
import Category from '../models/Category.js';


router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/create', createProduct);
router.delete('/:id', deleteProduct);
router.put('/:id', updateProduct);

export default router;
