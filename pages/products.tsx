import React from 'react';
import { useEffect, useState } from 'react';

const Products = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        // Fetch products from the API or local source
        const fetchProducts = async () => {
            const electronics = await fetch('https://api.example.com/products/electronics');
            const clothes = await fetch('https://api.example.com/products/clothes');
            const tech = await fetch('https://api.example.com/products/tech');

            const electronicsData = await electronics.json();
            const clothesData = await clothes.json();
            const techData = await tech.json();

            setProducts([...electronicsData, ...clothesData, ...techData]);
        };

        fetchProducts();
    }, []);

    return (
        <div>
            <h1>All Products</h1>
            <ul>
                {products.map((product) => (
                    <li key={product.id}>{product.name} - ${product.price}</li>
                ))}
            </ul>
        </div>
    );
};

export default Products;