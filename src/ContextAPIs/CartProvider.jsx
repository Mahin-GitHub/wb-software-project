import React, { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
    const [coursesData, setCoursesData] = useState([]);
    const [cart, setCart] = useState([]);
    const [orderDetails, setOrderDetails] = useState(null); // store latest order

    // Fetch courses
    useEffect(() => {
        fetch("https://itder.com/api/get-course-list")
            .then((res) => res.json())
            .then((data) => setCoursesData(data.courseData || []))
            .catch((err) => console.error(err));
    }, []);

    // Load cart from localStorage
    useEffect(() => {
        const savedCart = localStorage.getItem("cart");
        if (savedCart) setCart(JSON.parse(savedCart));
    }, []);

    // Save cart to localStorage
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    // Add course to cart
    const addCart = (course) => {
        const exists = cart.find((item) => item.id === course.id);
        if (exists) {
            toast.error("This course is already in your cart!", { autoClose: 2000 });
        } else {
            setCart([...cart, { ...course, quantity: 1 }]);
            toast.success("Course added successfully!", { autoClose: 2000 });
        }
    };

    // Remove course
    const removeCart = (id) => {
        const updatedCart = cart.filter((item) => item.id !== id);
        setCart(updatedCart);
        toast.info("Course removed from cart", { autoClose: 2000 });
    };

    // Update quantity
    const updateQuantity = (id, quantity) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
            )
        );
    };

    // Submit order
    const submitOrder = (formData) => {
        if (cart.length === 0) {
            toast.error("Cart is empty!", { autoClose: 2000 });
            return;
        }

        const generatedOrderId = `ORD-${Date.now()}`;
        const totalPrice = cart.reduce(
            (acc, item) => acc + item.discount_price * (item.quantity || 1),
            0
        );

        const orderData = {
            orderId: generatedOrderId,
            formData,
            cart,
            totalPrice,
            createdAt: new Date().toLocaleString(),
        };

        setOrderDetails(orderData);
        toast.success("Order submitted successfully!", { autoClose: 2000 });
        console.log("Order Submitted:", orderData);

        setCart([]); // clear cart after submit
    };

    // Search order by orderId
    const getOrderById = (orderId) => {
        if (orderDetails && orderDetails.orderId === orderId) return orderDetails;
        return null;
    };

    return (
        <CartContext.Provider
            value={{
                coursesData,
                cart,
                setCart,
                orderDetails,
                addCart,
                removeCart,
                updateQuantity,
                submitOrder,
                getOrderById,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export default CartProvider;


