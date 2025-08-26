
import React, { useState, useContext } from "react";
import { CartContext } from "../../ContextAPIs/CartProvider";
import { IoMdSearch } from "react-icons/io";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Search = () => {
  const { orderDetails } = useContext(CartContext); 
  const [searchTerm, setSearchTerm] = useState("");
  const [foundOrder, setFoundOrder] = useState(null);

  const handleSearch = () => {
    if (!orderDetails) {
      toast.error("No order submitted yet!", { autoClose: 2000 });
      setFoundOrder(null);
      return;
    }

    const student = orderDetails.formData; 

    // search by orderId, formNo, name, email
    if (
      orderDetails.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.formNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase())
    ) {
      setFoundOrder(orderDetails);
      toast.success("Order found!", { autoClose: 2000 });
    } else {
      setFoundOrder(null);
      toast.error("No results found.", { autoClose: 2000 });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Search Order</h1>

      <div className="w-full max-w-lg relative mb-6">
        <input
          type="text"
          placeholder="Search by Order ID, Form No, Name or Email"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full h-12 px-4 border rounded-md outline-none"
        />
        <IoMdSearch
          className="absolute right-4 top-3 text-2xl cursor-pointer"
          onClick={handleSearch}
        />
      </div>

      {foundOrder ? (
        <div className="mt-5 w-full max-w-2xl bg-white shadow-md rounded-lg p-6">
          <div className="text-center mb-4">
            <h2 className="text-2xl font-bold">Order Details</h2>
            <p className="mt-2 bg-[#D2C5A2] inline-block px-4 py-2 rounded font-semibold">
              Order ID: {foundOrder.orderId}
            </p>
            <p className="text-gray-500 mt-1">Form No: {foundOrder.formData.formNo}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="space-y-2">
              <p><strong>Name:</strong> {foundOrder.formData.fullName}</p>
              <p><strong>Email:</strong> {foundOrder.formData.email}</p>
              <p><strong>Parent Name:</strong> {foundOrder.formData.parentName}</p>
              <p><strong>Parent Number:</strong> {foundOrder.formData.parentNumber}</p>
            </div>

            <div className="space-y-2">
              <p><strong>School/College:</strong> {foundOrder.formData.school}</p>
              <p><strong>Job Info:</strong> {foundOrder.formData.jobInfo}</p>
              <p><strong>Mobile:</strong> {foundOrder.formData.mobile}</p>
            </div>
          </div>

          <h3 className="text-xl font-bold mb-2">Courses Ordered</h3>
          <div className="overflow-x-auto">
            <table className="w-full border">
              <thead>
                <tr className="border-b">
                  <th className="p-2 text-left">Course Name</th>
                  <th className="p-2 text-left">Quantity</th>
                  <th className="p-2 text-right">Price</th>
                  <th className="p-2 text-right">Sub Total</th>
                </tr>
              </thead>
              <tbody>
                {foundOrder.cart.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="p-2">{item.course_name}</td>
                    <td className="p-2">{item.quantity || 1}</td>
                    <td className="p-2 text-right">{item.discount_price} BDT</td>
                    <td className="p-2 text-right">
                      {item.discount_price * (item.quantity || 1)} BDT
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="3" className="text-right font-bold p-2">
                    Total:
                  </td>
                  <td className="text-right font-bold p-2">{foundOrder.totalPrice} BDT</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      ) : (
        <p className="text-red-500 font-semibold mt-4">No results found.</p>
      )}
    </div>
  );
};

export default Search;
