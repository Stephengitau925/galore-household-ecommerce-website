import React from 'react';

const categories = [
    { name: 'All Products', path: '/' },
    { name: 'Cookware', path: '/category/cookware' },
    { name: 'Kitchenware', path: '/category/kitchenware' },
    { name: 'Bedding', path: '/category/bedding' },
    { name: 'Furniture', path: '/category/furniture' },
];

const CategoryMenu = () => {
    return (
        <nav className="category-menu">
            <ul>
                {categories.map((category, index) => (
                    <li key={index}>
                        <a href={category.path}>{category.name}</a>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default CategoryMenu;