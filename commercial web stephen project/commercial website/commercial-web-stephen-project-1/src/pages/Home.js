import React, { useEffect, useState } from 'react';
import ProductGrid from '../components/ProductGrid';
import CategoryMenu from '../components/CategoryMenu';
import FilterSidebar from '../components/FilterSidebar';
import cookwareData from '../assets/products/cookware.json';
import kitchenwareData from '../assets/products/kitchenware.json';
import beddingData from '../assets/products/bedding.json';
import furnitureData from '../assets/products/furniture.json';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);

    useEffect(() => {
        // Combine all product categories into a single array for featured products
        const allProducts = [
            ...cookwareData,
            ...kitchenwareData,
            ...beddingData,
            ...furnitureData,
        ];
        // Set featured products (for example, the first 8 products)
        setFeaturedProducts(allProducts.slice(0, 8));
    }, []);

    return (
        <div className="home">
            <CategoryMenu />
            <FilterSidebar />
            <h2>Featured Products</h2>
            <ProductGrid products={featuredProducts} />
        </div>
    );
};

export default Home;