import React, { useState } from 'react';

const FilterSidebar = ({ onFilterChange }) => {
    const [priceRange, setPriceRange] = useState([0, 500]);
    const [inStock, setInStock] = useState(false);
    const [onSale, setOnSale] = useState(false);

    const handlePriceChange = (e) => {
        const value = e.target.value.split(',').map(Number);
        setPriceRange(value);
        onFilterChange({ priceRange: value, inStock, onSale });
    };

    const handleStockChange = (e) => {
        setInStock(e.target.checked);
        onFilterChange({ priceRange, inStock: e.target.checked, onSale });
    };

    const handleSaleChange = (e) => {
        setOnSale(e.target.checked);
        onFilterChange({ priceRange, inStock, onSale: e.target.checked });
    };

    return (
        <div className="filter-sidebar">
            <h3>Filter Products</h3>
            <div className="filter-section">
                <h4>Price Range</h4>
                <input
                    type="range"
                    min="0"
                    max="500"
                    value={priceRange.join(',')}
                    onChange={handlePriceChange}
                />
                <p>Price: ${priceRange[0]} - ${priceRange[1]}</p>
            </div>
            <div className="filter-section">
                <h4>Stock Status</h4>
                <label>
                    <input
                        type="checkbox"
                        checked={inStock}
                        onChange={handleStockChange}
                    />
                    In Stock
                </label>
            </div>
            <div className="filter-section">
                <h4>On Sale</h4>
                <label>
                    <input
                        type="checkbox"
                        checked={onSale}
                        onChange={handleSaleChange}
                    />
                    On Sale
                </label>
            </div>
        </div>
    );
};

export default FilterSidebar;