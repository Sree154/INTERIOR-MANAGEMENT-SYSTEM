# Interior Management System Backend

This is the backend for the Interior Management System, built with Node.js, Express, and MongoDB.

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB installed and running locally (or update `.env` with your URI)

### Installation

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```

### Running the Server

-   **Development Mode** (with hot reload):
    ```bash
    npm run dev
    ```
-   **Production Mode**:
    ```bash
    npm start
    ```

The server runs on `http://localhost:5000` by default.

## API Endpoints

### Authentication
-   `POST /api/auth/register`: Register a new user.
-   `POST /api/auth/login`: Login user/admin.
-   `POST /api/auth/seed`: Create an initial admin account (Body: `{ "email": "admin@example.com", "password": "admin", "name": "Admin" }`).

### Products
-   `GET /api/products`: Get all products.
-   `GET /api/products/:id`: Get single product.
-   `POST /api/products`: (Admin) Create product.
-   `PUT /api/products/:id`: (Admin) Update product.
-   `DELETE /api/products/:id`: (Admin) Delete product.
-   `POST /api/products/upload`: (Admin) Upload image.

### Cart
-   `GET /api/cart`: Get user cart.
-   `POST /api/cart`: Add/Update item in cart.
-   `DELETE /api/cart/:id`: Remove item from cart.
-   `DELETE /api/cart`: Clear cart.

### Orders
-   `POST /api/orders`: Create new order.
-   `GET /api/orders/myorders`: Get user orders.

## Frontend Integration Notes

To integrate this backend with your existing React frontend, you need to update your Context providers to make API calls instead of using local state/storage.

### 1. Update `src/context/AuthContext.jsx`

Replace the mock logic with API calls:

```javascript
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const login = async (email, password) => {
        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            const data = await response.json();
            if (response.ok) {
                setUser(data);
                localStorage.setItem('user', JSON.stringify(data));
                return true;
            } else {
                alert(data.message);
                return false;
            }
        } catch (error) {
            console.error(error);
            return false;
        }
    };

    const signup = async (name, email, password) => {
        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password }),
            });
            const data = await response.json();
            if (response.ok) {
                setUser(data);
                localStorage.setItem('user', JSON.stringify(data));
                return true;
            } else {
                alert(data.message);
                return false;
            }
        } catch (error) {
            console.error(error);
            return false;
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
```

### 2. Update `src/context/CartContext.jsx`

```javascript
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCart([]);
    }
  }, [user]);

  const fetchCart = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/cart', {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      const data = await res.json();
      if (res.ok) setCart(data);
    } catch (err) {
      console.error(err);
    }
  };

  const addToCart = async (product) => {
    if (!user) return alert('Please login to add to cart');
    try {
      const res = await fetch('http://localhost:5000/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({ productId: product._id || product.id, quantity: 1 }),
      });
      const data = await res.json();
      if (res.ok) setCart(data);
    } catch (err) {
      console.error(err);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/cart/${productId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${user.token}` },
      });
      const data = await res.json();
      if (res.ok) setCart(data);
    } catch (err) {
      console.error(err);
    }
  };

  const clearCart = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/cart', {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${user.token}` },
      });
      if (res.ok) setCart([]);
    } catch (err) {
      console.error(err);
    }
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        getCartTotal,
        getCartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
```

### 3. Product Images

Ensure your product images are uploaded via the Admin panel. The backend serves them from `http://localhost:5000/uploads/filename.jpg`. You might need to prepend the backend URL to image paths if they are relative.
