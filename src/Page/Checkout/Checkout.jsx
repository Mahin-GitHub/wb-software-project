import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom"; 
import { CartContext } from "../../ContextAPIs/CartProvider";

const Checkout = () => {
  const { cart, submitOrder } = useContext(CartContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    formNo: "",
    parentName: "",
    parentNumber: "",
    school: "",
    jobInfo: "",
    email: "",
    gender: "",
    presentAddress: "",
    permanentAddress: "",
    nid: "",
    mobile: "",
    guardianName: "",
    dob: "",
    bloodGroup: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitOrder(formData); 
    navigate("/order-details");
  };

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.discount_price * (item.quantity || 1),
    0
  );

  return (
    <div className="mt-5 border mx-2">
      <div className="bg-[#6f42c1] text-white p-6 text-center mb-5">
        <h2 className="text-5xl font-bold">Trainee Admission Form</h2>
      </div>

      <form className="bg-white shadow-md rounded-lg p-6" onSubmit={handleSubmit}>
        {/*Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="fullName" className="block font-semibold mb-2">Full Name:</label>
            <input type="text" id="fullName" value={formData.fullName} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" required />
          </div>
          <div>
            <label htmlFor="formNo" className="block font-semibold mb-2">Form no:</label>
            <input type="text" id="formNo" value={formData.formNo} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" required />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="parentName" className="block font-semibold mb-2">Father/Mother Name:</label>
            <input type="text" id="parentName" value={formData.parentName} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" required />
          </div>
          <div>
            <label htmlFor="parentNumber" className="block font-semibold mb-2">Parent Contact Number:</label>
            <input type="text" id="parentNumber" value={formData.parentNumber} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" required />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="school" className="block font-semibold mb-2">School/College:</label>
            <input type="text" id="school" value={formData.school} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" />
          </div>
          <div>
            <label htmlFor="jobInfo" className="block font-semibold mb-2">Job Information:</label>
            <input type="text" id="jobInfo" value={formData.jobInfo} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="email" className="block font-semibold mb-2">Email:</label>
            <input type="email" id="email" value={formData.email} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" required />
          </div>
          <div>
            <label htmlFor="gender" className="block font-semibold mb-2">Gender:</label>
            <select id="gender" value={formData.gender} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" required>
              <option value="">Select Gender</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Others">Others</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="presentAddress" className="block font-semibold mb-2">Present Address:</label>
            <textarea id="presentAddress" value={formData.presentAddress} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" required />
          </div>
          <div>
            <label htmlFor="permanentAddress" className="block font-semibold mb-2">Permanent Address:</label>
            <textarea id="permanentAddress" value={formData.permanentAddress} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" required />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="nid" className="block font-semibold mb-2">NID Number:</label>
            <input type="text" id="nid" value={formData.nid} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" />
          </div>
          <div>
            <label htmlFor="mobile" className="block font-semibold mb-2">Mobile No:</label>
            <input type="text" id="mobile" value={formData.mobile} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" required />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="guardianName" className="block font-semibold mb-2">Local Guardian’s Name:</label>
            <input type="text" id="guardianName" value={formData.guardianName} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" />
          </div>
          <div>
            <label htmlFor="dob" className="block font-semibold mb-2">Date of Birth:</label>
            <input type="date" id="dob" value={formData.dob} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2" required />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="bloodGroup" className="block font-semibold mb-2">Blood Group:</label>
            <select id="bloodGroup" value={formData.bloodGroup} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2">
              <option value="">Select Blood Group</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
          </div>
        </div>

        {/* Cart Details */}
        <div className="mt-6">
          <h2 className="text-xl font-bold mb-4">Cart Details</h2>
          <div className="overflow-x-auto">
            <table className="w-full border">
              <thead>
                <tr className="border-b">
                  <th className="p-2 text-left">Course</th>
                  <th className="p-2 text-center">Price</th>
                  <th className="p-2 text-center">Quantity</th>
                  <th className="p-2 text-center">Sub Total</th>
                </tr>
              </thead>
              <tbody>
                {cart.length > 0 ? (
                  cart.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="p-2 flex items-center gap-2">
                        <img src={item.photo || "/default.jpg"} alt={item.course_name} className="h-10 w-16 object-cover" />
                        <span>{item.course_name}</span>
                      </td>
                      <td className="text-center p-2">{item.discount_price} BDT</td>
                      <td className="text-center p-2">{item.quantity || 1}</td>
                      <td className="text-center p-2">{item.discount_price * (item.quantity || 1)} BDT</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center p-4">No courses in cart.</td>
                  </tr>
                )}
              </tbody>
              {cart.length > 0 && (
                <tfoot>
                  <tr>
                    <td colSpan="3" className="text-right font-bold p-2">Total:</td>
                    <td className="text-center font-bold p-2">{totalPrice} BDT</td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>

        <button type="submit" className="mt-6 w-full py-2 px-4 bg-blue-500 text-white font-bold rounded hover:bg-blue-600">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Checkout;
