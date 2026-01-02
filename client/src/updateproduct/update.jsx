import React, { useEffect, useState } from 'react';
import './update.css';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const UpdateProduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState({
        name: "",
        price: "",
        quantity: "",
        image: ""
    });
    const [preview, setPreview] = useState("");

    // 1. Purana Data Load Karein
    useEffect(() => {
        axios.get(`${process.env.REACT_APP_API_URL}/product/${id}`)
            .then((response) => {
                // Backend se data fields ko mapping karein
                setProduct({
                    name: response.data.name,
                    price: response.data.price,
                    quantity: response.data.quantity,
                    image: response.data.image
                });
                if (response.data.image) {
                    setPreview(`${process.env.REACT_APP_API_URL.replace('/api', '')}/images/${response.data.image}`);
                }
            })
            .catch((error) => console.log(error));
    }, [id]);

    const inputHandler = (e) => {
        const { name, value } = e.target;
        setProduct({ ...product, [name]: value });
    };

    const fileHandler = (e) => {
        const file = e.target.files[0];
        setProduct({ ...product, image: file });
        setPreview(URL.createObjectURL(file));
    };

    const submitForm = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', product.name);
        formData.append('price', product.price);
        formData.append('quantity', product.quantity);
        if (product.image && typeof product.image !== "string") {
            formData.append('image', product.image);
        }

        await axios.put(`${process.env.REACT_APP_API_URL}/update/product/${id}`, formData)
            .then((response) => {
                toast.success("Product Updated!", { position: "top-right", duration: 4000 });
                navigate("/");
            })
            .catch((error) => toast.error("Update Failed!"));
    };

    return (
        <div className="updateProductContainer"> 
            <div className="updateCard"> 

             <Link to="/" className="btn btn-secondary">
                            <i className="fa-solid fa-backward"></i> Back to Dashboard</Link>

                <h3 className='productName'>Update Product</h3>
                
                <form onSubmit={submitForm}>
                    <div className="image-upload-section">
                        <label>Product Image</label>
                        <div className="preview-box">
                            <img src={preview || "https://via.placeholder.com/150"} alt="preview" />
                            <div className="upload-overlay">
                                <input type="file" onChange={fileHandler} accept="image/*" id="file-input" />
                                <label htmlFor="file-input">Change Photo</label>
                            </div>
                        </div>
                    </div>

                    <div className="inputGroup">
                        <label>Product Name</label>
                        <input type="text" name="name" value={product.name} onChange={inputHandler} placeholder="e.g. Sony Headphones" />
                    </div>

                    <div className="row-inputs">
                        <div className="inputGroup">
                            <label>Price ($)</label>
                            <input type="number" name="price" value={product.price} onChange={inputHandler} placeholder="299" />
                        </div>
                        <div className="inputGroup">
                            <label>Quantity</label>
                            <input type="number" name="quantity" value={product.quantity} onChange={inputHandler} placeholder="10" />
                        </div>
                    </div>

                    <button type="submit" className="update-btn">Save Changes</button>
                </form>
            </div>
        </div>
    );
};

export default UpdateProduct;