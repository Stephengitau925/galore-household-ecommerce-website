import React from 'react';
import { useParams } from 'react-router-dom';
import products from '../assets/products'; // Assuming you have a way to import all products

const ProductDetail = () => {
    const { productId } = useParams();
    const product = products.find(item => item.id === parseInt(productId));

    if (!product) {
        return <div>Product not found</div>;
    }

    return (
        <div className="product-detail">
            <h1>{product.name}</h1>
            <img src={product.image} alt={product.name} />
            <p>{product.description}</p>
            <p>Price: ${product.price.toFixed(2)}</p>
            <p>Status: {product.inStock ? 'In Stock' : 'Out of Stock'}</p>
            <button disabled={!product.inStock}>Add to Cart</button>
        </div>
    );
};

export default ProductDetail;