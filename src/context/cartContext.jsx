import { createContext, useContext, useEffect, useState } from "react";
import { getCart } from "../services/cartService";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cartCount, setCartCount] = useState(0);

    const loadCart = async () => {

        const token = localStorage.getItem("token");

        // User not logged in
        if (!token) {
            setCartCount(0);
            return;
        }

        try {

            const response = await getCart();

            setCartCount(response.count);

        } catch (error) {

            console.log(error);

            setCartCount(0);

        }

    };

    useEffect(() => {

        loadCart();

    }, []);

    return (

        <CartContext.Provider
            value={{
                cartCount,
                setCartCount,   // <-- Added
                loadCart
            }}
        >

            {children}

        </CartContext.Provider>

    );

};

export const useCart = () => useContext(CartContext);