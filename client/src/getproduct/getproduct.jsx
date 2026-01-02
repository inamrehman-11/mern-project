import React, { useEffect, useState } from 'react';
import './getproduct.css'; // Apni css file ka naam check kar lein
import axios from 'axios';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const ProductList = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_URL}/products`); // Route wahi rakhein jo backend mein hai
                setProducts(response.data);
            } catch (error) {
                console.log("Error fetching products:", error);
            }
        };
        fetchData();
    }, []);

    const deleteProduct = async (productId) => {
        await axios.delete(`${process.env.REACT_APP_API_URL}/delete/product/${productId}`)
            .then((response) => {
                setProducts((prev) => prev.filter((p) => p._id !== productId));
                toast.success(response.data.message, { position: "top-right" });
            })
            .catch((error) => console.log(error));
    };

    return (
        <div className="product-display-container">
    {/* Naya Header/Navbar Section */}
    
    <div className="product-header-nav">
        <h2 className="product-management">Product Management</h2>
        <Link to="/add" className="create-btn">
            Create a Product <i className="fa-solid fa-plus"></i>
        </Link>
    </div>

    
    {products.length === 0 ? (
    <div className="noData">
        <h3 className="noProduct">No Products To Display</h3>
    </div>
     ) : (
       <>

                    {/* --- Cards Section --- */}
    <div className="productGrid">
            {products.map((product) => (
    <div className="productCard" key={product._id}>
            <img src={`${process.env.REACT_APP_API_URL.replace('/api', '')}/images/${product.image}`} alt={product.name} />

    <div className="cardBody">
            <h4>{product.name}</h4>
            <p>Quantity: {product.quantity}</p>
            <p>Price: ${product.price}</p>

    <div className="cardButtons">
                 <Link to={`/update/${product._id}`} className="btn btn-info">
                 <i className="fa-solid fa-pen-to-square"></i></Link>

                <button onClick={() => deleteProduct(product._id)} className="btn btn-danger">
                <i className="fa-solid fa-trash"></i> </button> 

     </div>
     </div>
     </div>
     ))}
     </div>

                    {/* --- Table Section --- */}
                    <div className="table-container">
                        <table className="product-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Image</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((product) => (
                                    <tr key={product._id}>
                                        <td>{product.name}</td>
                                        <td>${product.price}</td>
                                        <td>{product.quantity}</td>
                                        <td>
                                            <img src={`${process.env.REACT_APP_API_URL.replace('/api', '')}/images/${product.image}`} alt="img" />
                            </td>
                            <td className="actionButtons">
                                            <Link to={`/update/${product._id}`} className="btn btn-info">
                                              <i className="fa-solid fa-pen-to-square"></i>
                                            </Link>
                                            <button onClick={() => deleteProduct(product._id)} className="btn btn-danger">
                                                <i className="fa-solid fa-trash"></i>
                                            </button>
                             </td>
                            </tr>
                          ))}
                        </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    );
};

export default ProductList;