import React from "react";
import { MdShoppingCart } from "react-icons/md";
import { toast } from "react-toastify";

const Cart = ({ cartData, setCartData }) => {
  const totalPrice = cartData.reduce((sum, current) => sum + current.price, 0);

  const handleRemove = (item) => {
    const filteredData = cartData.filter(
      (filteredItem) => filteredItem.id !== item.id,
    );
    if (filteredData) {
      setCartData(filteredData);
      toast.info(`${item.name} removed from cart.🗑️`, {
        position: "top-center",
      });
    }
  };

  const handlePayment = () => {
    setCartData([]);
    toast.success("Payment Successful! Thank you.", {
      position: "top-center",
    });
  };

  return (
    <div className="max-w-7xl mx-auto mb-10 md:mb-20">
      <div className="px-4">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-8 text-gray-800">
          Your Cart
        </h2>
        {cartData.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white border border-gray-200 rounded-2xl shadow-sm">
            <div className="bg-gray-50 p-6 rounded-full mb-4">
              <MdShoppingCart className="w-16 h-16 text-gray-300 animate-pulse" />
            </div>
            <p className="text-xl font-bold text-gray-400">
              Your cart is empty
            </p>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-4">
            {cartData.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border border-gray-200 bg-white rounded-2xl p-3 md:p-4 shadow-sm hover:border-purple-200 transition-colors"
              >
                <div className="flex gap-4 items-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center border border-gray-100 rounded-xl bg-gray-50 overflow-hidden">
                    <img
                      className="w-full h-full object-contain p-2"
                      src={item.icon}
                      alt={item.name}
                    />
                  </div>
                  <div>
                    <h2 className="font-bold text-gray-800 md:text-lg">
                      {item.name}
                    </h2>
                    <p className="text-purple-600 font-semibold">
                      ${item.price}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleRemove(item)}
                  className="px-4 py-2 text-sm font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="bg-gray-50 rounded-2xl p-6 mt-6 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <span className="text-lg text-gray-600 font-medium">
                  Total Amount:
                </span>
                <span className="text-3xl font-extrabold text-gray-900">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
              <button
                onClick={handlePayment}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-white font-bold text-lg shadow-lg hover:shadow-purple-200 transform active:scale-[0.98] transition-all"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
