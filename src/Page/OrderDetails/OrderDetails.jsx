import React, { useContext } from "react";
import { CartContext } from "../../ContextAPIs/CartProvider";

const OrderDetails = () => {
  const { orderDetails } = useContext(CartContext);

  if (!orderDetails) {
    return (
      <div className="text-center mt-10 text-xl font-semibold">
        No order submitted yet.
      </div>
    );
  }

  const { orderId, formData, cart, totalPrice, createdAt } = orderDetails;

  return (
    <div className="mt-5 mx-2">
      <div className="bg-white shadow-md rounded-lg p-6">
        <div className="text-center mb-4">
          <h2 className="text-2xl font-bold">Order Details</h2>
          <p className="mt-2 bg-[#D2C5A2] inline-block px-4 py-2 rounded font-semibold">
            Order ID: {orderId}
          </p>
          <p className="text-gray-500 mt-1">Placed on: {createdAt}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="space-y-2">
            <p>
              <strong>Full Name:</strong> {formData.fullName}
            </p>
            <p>
              <strong>Form No:</strong> {formData.formNo}
            </p>
            <p>
              <strong>Parent Name:</strong> {formData.parentName}
            </p>
            <p>
              <strong>Parent Number:</strong> {formData.parentNumber}
            </p>
            <p>
              <strong>School/College:</strong> {formData.school}
            </p>
            <p>
              <strong>Job Info:</strong> {formData.jobInfo}
            </p>
            <p>
              <strong>Email:</strong> {formData.email}
            </p>
            <p>
              <strong>Gender:</strong> {formData.gender}
            </p>
          </div>

          <div className="space-y-2">
            <p>
              <strong>Present Address:</strong> {formData.presentAddress}
            </p>
            <p>
              <strong>Permanent Address:</strong> {formData.permanentAddress}
            </p>
            <p>
              <strong>NID:</strong> {formData.nid}
            </p>
            <p>
              <strong>Mobile:</strong> {formData.mobile}
            </p>
            <p>
              <strong>Guardian Name:</strong> {formData.guardianName}
            </p>
            <p>
              <strong>DOB:</strong> {formData.dob}
            </p>
            <p>
              <strong>Blood Group:</strong> {formData.bloodGroup}
            </p>
          </div>
        </div>

        <h3 className="text-xl font-bold mb-2">Courses Ordered</h3>
        <div className="overflow-x-auto">
          <table className="w-full border">
            <thead>
              <tr className="border-b">
                <th className="p-2 text-left">Image</th>
                <th className="p-2 text-left">Course Name</th>
                <th className="p-2 text-left">Quantity</th>
                <th className="p-2 text-right">Price</th>
                <th className="p-2 text-right">Sub Total</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="p-2">
                    <img
                      src={item.photo || "/default.jpg"}
                      alt={item.course_name}
                      className="h-10 w-16 object-cover"
                    />
                  </td>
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
                <td colSpan="4" className="text-right font-bold p-2">
                  Total:
                </td>
                <td className="text-right font-bold p-2">{totalPrice} BDT</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
