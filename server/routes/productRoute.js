import express from 'express';
// Controller functions ke naam check karlein ke yahi hain productController mein
import { create, deleteUser, getAllUsers, getUserById, update } from '../controller/productController.js';
import multer from 'multer';
import path from 'path';


const route = express.Router();
// 1. Multer Storage Setup
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/images'); 
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); 
    }
});

const upload = multer({ storage: storage });

// 2. Corrected Routes (Dushmani khatam, naming professional!)

// Create Product (Image upload ke sath)
route.post("/create/product", upload.single('image'), create);

// Get All Products
route.get("/products", getAllUsers);

// Get Single Product by ID
route.get("/product/:id", getUserById);

// Update Product (Image upload ke sath)
route.put("/update/product/:id", upload.single('image'), update);

// Delete Product
route.delete("/delete/product/:id", deleteUser);

export default route;