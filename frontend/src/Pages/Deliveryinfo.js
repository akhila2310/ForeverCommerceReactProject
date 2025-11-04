import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../Context/ShopContext";

function Deliveryinfo() {
  const [selectedPayment, setSelectedPayment] = useState("");
  const navigate = useNavigate();
  const { placeOrder } = useContext(ShopContext);

  const handlePlaceOrder = () => {
  if (!selectedPayment) {
    alert("Please select a payment method before placing your order.");
    return;
  }

  // Example structure for address info (you can collect it from your form inputs)
  const deliveryInfo = {
    firstName: "John",
    lastName: "Doe",
    address: "123 Main St",
    city: "New York",
    state: "NY",
    zip: "12345",
    phone: "9876543210",
    paymentMethod: selectedPayment,
  };

  placeOrder(deliveryInfo); // ✅ send address info to backend
};


  const inputFields = [
    { placeholder: "First name", colSpan: 1 },
    { placeholder: "Last name", colSpan: 1 },
    { placeholder: "Email address", colSpan: 2 },
    { placeholder: "Street", colSpan: 2 },
    { placeholder: "City", colSpan: 1 },
    { placeholder: "State", colSpan: 1 },
    { placeholder: "Zip code", colSpan: 1 },
    { placeholder: "Country", colSpan: 1 },
    { placeholder: "Phone", colSpan: 2 },
  ];

  const paymentMethods = [
    { id: "stripe", name: "Stripe" },
    { id: "razorpay", name: "Razorpay" },
    { id: "cod", name: "Cash on Delivery" },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row justify-between px-8 md:px-20 py-12 gap-12">
      {/* LEFT: Delivery Info */}
      <div className="flex-1">
        <h2 className="text-lg font-semibold tracking-wide uppercase mb-6">
          Delivery <span className="font-light">Information</span>
        </h2>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {inputFields.map((field, index) => (
            <input
              key={index}
              type="text"
              placeholder={field.placeholder}
              className={`border border-gray-300 p-3 rounded-md w-full focus:outline-none focus:border-gray-500 ${
                field.colSpan === 2 ? "md:col-span-2" : ""
              }`}
            />
          ))}
        </form>
      </div>

      {/* RIGHT: Cart Totals + Payment */}
      <div className="w-full md:w-[40%]">
        <h2 className="text-lg font-semibold tracking-wide uppercase mb-4">
          Payment <span className="font-light">Method</span>
        </h2>

        <div className="flex flex-col md:flex-row gap-3 mb-6">
          {paymentMethods.map((method) => (
            <label
              key={method.id}
              className={`flex items-center border rounded-md px-4 py-3 cursor-pointer transition ${
                selectedPayment === method.id
                  ? "border-gray-700 bg-gray-50"
                  : "border-gray-300 hover:border-gray-500"
              }`}
            >
              <input
                type="radio"
                name="payment"
                value={method.id}
                checked={selectedPayment === method.id}
                onChange={() => setSelectedPayment(method.id)}
                className="mr-3"
              />
              <span className="font-medium">{method.name}</span>
            </label>
          ))}
        </div>

        <button
          onClick={handlePlaceOrder}
          className="w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}

export default Deliveryinfo;
