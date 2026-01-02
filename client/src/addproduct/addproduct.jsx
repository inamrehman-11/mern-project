import React, { useState } from 'react';
import './addproduct.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const AddProduct = () => {
    const initialState = {
        name: "",
        price: "",
        quantity: "",
        image: ""
    };

    const [product, setProduct] = useState(initialState);
    const [preview, setPreview] = useState(""); // Image preview dikhane ke liye
    const navigate = useNavigate();

    // Text inputs (Name, Price, Quantity) handle karne ke liye
    const inputHandler = (e) => {
        const { name, value } = e.target;
        setProduct({ ...product, [name]: value });
    };

    // Image file handle karne ke liye
    const fileHandler = (e) => {
        const file = e.target.files[0];
        setProduct({ ...product, image: file });
        setPreview(URL.createObjectURL(file)); // For real-time preview
    };

    const submitForm = async (e) => {
        e.preventDefault();

        // FormData use karna zaroori hai kyunki hum image file bhej rahe hain
        const formData = new FormData();
        formData.append('name', product.name);
        formData.append('price', product.price);
        formData.append('quantity', product.quantity);
        formData.append('image', product.image);

        await axios.post(`${process.env.REACT_APP_API_URL}/create/product`, formData) // Backend route check karlein
            .then((response) => {
                toast.success(response.data.message, { 
                    position: "top-right",
                    duration: 8000 // 8 seconds tak toast dikhega
                });
                navigate("/");
            })
            .catch((error) => {
                console.log(error);
                toast.error("Something went wrong!");
            });
    };

    return (
        <div className="addUser">
            <Link to="/" className="btn btn-secondary">
                <i className="fa-solid fa-backward"></i> Back
            </Link>

            <h3>Add New Product</h3>

            <form className="addUserForm" onSubmit={submitForm}>
                
                {/* Image Upload & Preview Section */}


<div className="image-upload-section">
    <label className="main-label">Product Image</label>
    
    {/* Label ko clickable box bana diya */}
    <label htmlFor="file-input" className="preview-box">
        {preview ? (
            <img src={preview} alt="preview" />
        ) : (
            <div className="upload-placeholder">
                <i class="fa-solid fa-photo-film"></i>
                <p>Click to upload photo</p>
            </div>
        )}
    </label>

    {/* Input hidden rahega lekin label se trigger hoga */}
    <input 
        type="file" 
        onChange={fileHandler} 
        id="file-input" 
        accept="image/*" 
        style={{ display: "none" }} 
    />
</div>

                 {/*   <div className="inputGroup">
                    <label htmlFor="image">Product Image:</label>
                    <div style={{ margin: "10px 0" }}>
                        <img 
                            src={preview || "https://via.placeholder.com/150"} 
                            alt="preview" 
                            style={{ width: "120px", height: "120px", borderRadius: "8px", objectFit: "cover", border: "2px dashed #ccc" }} 
                        />
                    </div>
                    <input
                        type="file"
                        id="image"
                        onChange={fileHandler}
                        accept="image/*"
                        required
                    />
                </div> */}

                <div className="inputGroup">
                    <label htmlFor="name">Product Name:</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        onChange={inputHandler}
                        autoComplete='off'
                        placeholder='Enter Product Name'
                        required
                    />
                </div>

                <div className="inputGroup">
                    <label htmlFor="price">Price ($):</label>
                    <input
                        type="number"
                        id="price"
                        name="price"
                        onChange={inputHandler}
                        autoComplete='off'
                        placeholder='Enter Product Price'
                        required
                    />
                </div>

                <div className="inputGroup">
                    <label htmlFor="quantity">Quantity:</label>
                    <input
                        type="number"
                        id="quantity"
                        name="quantity"
                        onChange={inputHandler}
                        autoComplete='off'
                        placeholder='Enter Product Quantity'
                        required
                    />
                </div>

                <div className='inputGroup'>
                    <button type="submit" className="btn btn-primary">Add Product</button>
                </div>
            </form>
        </div>
    );
};

export default AddProduct;