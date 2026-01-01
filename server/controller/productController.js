import User from "../model/productModel.js";
import fs from "fs";
import path from "path";

// 1. Create Product
export const create = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Please upload a product image." });
        }

        // Frontend se bheje gaye fields ko sahi mapping dein
        const userData = new User({
            name: req.body.name,
            price: req.body.price,       // Mapping email to price
            quantity: req.body.quantity, // Mapping address to quantity
            image: req.file.filename 
        });

        // Product ke liye "Already Exists" check karne ki zaroorat nahi hoti (unless you want unique names)
        const savedData = await userData.save();
        res.status(200).json({ message: "Product created successfully.", data: savedData });

    } catch (error) {
        console.log("Error in Create:", error.message);
        res.status(500).json({ errorMessage: error.message });
    }
};

// 2. Get All Products
export const getAllUsers = async (req, res) => {
    try {
        const userData = await User.find();
        if (!userData || userData.length === 0) {
            return res.status(404).json({ message: "No products found" });
        }
        res.status(200).json(userData);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};

// 3. Get Product By ID
export const getUserById = async (req, res) => {
    try {
        const id = req.params.id;
        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(userExist);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};

// 4. Update Product
export const update = async (req, res) => {
    try {
        const id = req.params.id;
        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ message: "Product not found" });
        }

        const updatedData = {
            name: req.body.name,
            price: req.body.price,
            quantity: req.body.quantity
        };

        if (req.file) {
            // Purani image delete karna chahein toh yahan fs.unlink kar sakte hain
            updatedData.image = req.file.filename;
        }

        await User.findByIdAndUpdate(id, updatedData, { new: true });
        res.status(200).json({ message: "Product updated successfully." });
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};

// 5. Delete Product
export const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;
        const userExist = await User.findById(id);
        
        if (!userExist) {
            return res.status(404).json({ message: "Product not found" });
        }

        const imagePath = path.join('public/images', userExist.image);

        await User.findByIdAndDelete(id);

        if (fs.existsSync(imagePath)) {
            fs.unlink(imagePath, (err) => {
                if (err) console.log("Image delete error:", err);
            });
        }

        res.status(200).json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};