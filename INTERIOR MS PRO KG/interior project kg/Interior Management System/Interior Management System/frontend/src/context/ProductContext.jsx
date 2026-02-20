import React, { createContext, useContext, useState, useEffect } from 'react';
import io from 'socket.io-client';

const ProductContext = createContext();

export const useProduct = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();

        const socket = io('http://localhost:5000');

        socket.on('connect', () => {
            console.log('Connected to Socket.IO server');
        });

        socket.on('product:created', (newProduct) => {
            setProducts((prev) => [...prev, newProduct]);
        });

        socket.on('product:updated', (updatedProduct) => {
            setProducts((prev) =>
                prev.map((p) => (p._id === updatedProduct._id ? updatedProduct : p))
            );
        });

        socket.on('product:deleted', (deletedId) => {
            setProducts((prev) => prev.filter((p) => p._id !== deletedId));
        });

        return () => {
            socket.disconnect();
        };
    }, []);

    const fetchProducts = async () => {
        try {
            console.log('Fetching products from server...');
            const res = await fetch(`http://localhost:5000/api/products?t=${Date.now()}`);
            const data = await res.json();
            console.log('Fetched products:', data);
            setProducts(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching products:', error);
            setLoading(false);
        }
    };

    return (
        <ProductContext.Provider value={{ products, loading, fetchProducts }}>
            {children}
        </ProductContext.Provider>
    );
};
