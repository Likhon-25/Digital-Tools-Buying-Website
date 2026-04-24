import React from "react";
import { GiCheckMark } from "react-icons/gi";
import { toast } from "react-toastify";

const Product = ({ item, cartData, setCartData }) => {
  const isAlreadyInCart = cartData.some((cartItem) => cartItem.id === item.id);

  const handleAbbBtn = (item) => {
    const filterCar = cartData.find((cartItem) => cartItem.id === item.id);
    if (filterCar) {
      toast.warning(`${item.name} already in your cart.`, {
        position: "top-center",
      });
      return;
    } else {
      setCartData([...cartData, item]);
      toast.success(`${item.name} Product successfully added to the cart 🛒`, {
        position: "top-center",
      });
    }
  };

  return (
    <div className="border border-zinc-300 p-4 rounded-xl relative flex flex-col justify-between space-y-6 transition-all duration-300 hover:shadow-2xl bg-white">
      <div className="space-y-1 md:space-y-2">
        <p
          className={`absolute right-2 top-2 inline-flex rounded-full px-3 md:py-1 text-xs font-semibold capitalize ${
            item.tag === "popular"
              ? "bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-white"
              : item.tag === "best seller"
                ? "bg-[#FEF3C6] text-yellow-700"
                : item.tag === "new"
                  ? "bg-[#DBFCE7] text-green-700"
                  : ""
          }`}
        >
          {item.tag}
        </p>

        <img
          className="w-16 h-16 object-contain bg-white shadow-sm p-2 rounded-full border border-zinc-100"
          src={item.icon}
          alt={item.name}
        />

        <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">
          {item.name}
        </h1>

        <p className="text-sm md:text-lg text-zinc-500 leading-relaxed">
          {item.description}
        </p>

        <div className="flex items-center gap-1">
          <p>
            <span className="text-3xl font-bold text-gray-900">
              ${item.price}
            </span>
          </p>
          <p className="text-zinc-500">
            / <span>{item.period}</span>
          </p>
        </div>

        <div className="pt-2 space-y-2">
          {item.features.map((feature, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-zinc-500 text-sm md:text-base"
            >
              <GiCheckMark className="text-green-500 flex-shrink-0" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => handleAbbBtn(item)}
        className={`w-full py-3 rounded-full font-bold transition-all active:scale-95 ${
          isAlreadyInCart
            ? "bg-zinc-100 text-zinc-400 cursor-not-allowed border border-zinc-200"
            : "bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-white shadow-lg hover:opacity-90"
        }`}
      >
        {isAlreadyInCart ? "Added to Cart" : "Buy Now"}
      </button>
    </div>
  );
};

export default Product;
