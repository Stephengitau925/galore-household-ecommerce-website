import React, { useEffect, useState } from 'react';
import ProductGrid from '../components/ProductGrid';
import CategoryMenu from '../components/CategoryMenu';

const Category = ({ match }) => {
    const [products, setProducts] = useState([]);
    const category = match.params.category;

    useEffect(() => {
        const fetchProducts = async () => {
            const response = await fetch(`/assets/products/${category}.json`);
            const data = await response.json();
            setProducts(data);
        };

        fetchProducts();
    }, [category]);

    return (
        <div>
            <CategoryMenu />
            <h1>{category.charAt(0).toUpperCase() + category.slice(1)} Products</h1>
            <ProductGrid products={products} />
        </div>
    );
};

export default Category;