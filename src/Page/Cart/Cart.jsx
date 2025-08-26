import { useContext } from "react";
import { CartContext } from "../../ContextAPIs/CartProvider"; // adjust path
import { RiDeleteBin5Line } from "react-icons/ri";
import { Link } from "react-router-dom";

const Cart = () => {
    const { cart, removeCart, updateQuantity } = useContext(CartContext);

    // Calculate total price
    const totalPrice = cart.reduce((acc, item) => acc + item.discount_price * (item.quantity || 1), 0);

    return (
        <div className="m-mt_16px">
            <h1 className="text-sm text-start md:text-text_xl lg:py-0 font-bold">Cart</h1>
            <div className="pt-p_16px">
                <div className="lg:flex items-start gap-3">
                    {/* Left side cart table */}
                    <div className="w-full lg:w-[58%] bg-white border-2">
                        <table className="overflow-x-auto w-full">
                            <thead>
                                <tr className="border-b-4 border-gray-300">
                                    <th className="text-[14.4px] w-6/12 font-bold p-[7px] text-black">Course</th>
                                    <th className="text-[14.4px] font-bold p-[7px] text-black">Price</th>
                                    <th className="text-[14.4px] font-bold p-[7px] text-black">Quantity</th>
                                    <th className="text-[14.4px] font-bold p-[7px] text-black">Sub Total</th>
                                </tr>
                            </thead>

                            <tbody>
                                {cart.length > 0 ? (
                                    cart.map((item) => (
                                        <tr key={item.id} className="border-b border-gray-300">
                                            {/* Course column */}
                                            <td>
                                                <div className="flex items-center justify-center">
                                                    <div className="w-[20%] text-center flex items-center justify-center">
                                                        <RiDeleteBin5Line
                                                            className="text-xl hover:text-footer_color cursor-pointer"
                                                            onClick={() => removeCart(item.id)}
                                                        />
                                                    </div>
                                                    <div className="flex flex-col text-center justify-center items-center py-2 w-[80%]">
                                                        <img
                                                            className="h-[40px] w-[70px]"
                                                            src={item.photo || "/default.jpg"} // fallback if no image
                                                            alt={item.course_name}
                                                        />
                                                        <p className="text-[14.4px] px-[7px] text-center flex">
                                                            {item.course_name} <span className="hidden lg:flex">- {item.unit_name}</span>
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Price */}
                                            <td>
                                                <p className="text-[14.4px] font-bold p-[7px] text-black text-center">
                                                    {item.discount_price} BDT
                                                </p>
                                            </td>

                                            {/* Quantity */}
                                            <td>
                                                <div className="flex justify-center">
                                                    <div className="border">
                                                        {/* Decrease */}
                                                        <button
                                                            className="px-4 w-[30px] font-bold"
                                                            onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                                                        >
                                                            -
                                                        </button>

                                                        {/* Quantity display */}
                                                        <input
                                                            type="number"
                                                            value={item.quantity || 1}
                                                            readOnly
                                                            className="font-bold w-[30px] lg:w-[60px] px-2 text-center"
                                                        />

                                                        {/* Increase */}
                                                        <button
                                                            className="px-4 w-[30px] font-bold"
                                                            onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Subtotal */}
                                            <td>
                                                <p className="text-[14.4px] font-bold p-[7px] text-black text-center">
                                                    {item.discount_price * (item.quantity || 1)} BDT
                                                </p>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="text-center py-4 text-gray-500">
                                            Your cart is empty
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Right side cart summary */}
                    <div className="lg:w-[41%] bg-white border-2">
                        <div className="px-[30px]">
                            <h2 className="font-bold text-start text-text_medium pt-2 pb-1 border-b-2 border-black">
                                Cart Summary
                            </h2>
                            <div className="py-3 flex justify-between border-b border-gray-300">
                                <p className="text-black font-bold">Total Price</p>
                                <p className="text-black font-bold">{totalPrice} BDT</p>
                            </div>

                            <Link
                                to={`/checkout`}
                                state={"bdt"}
                                className="font-medium text-black mb-2 border-2 hover:bg-[#D2C5A2] duration-300 py-2 px-4 block text-center mx-auto w-full"
                            >
                                PROCEED TO CHECKOUT
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
