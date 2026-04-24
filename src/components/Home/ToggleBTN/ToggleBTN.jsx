import React, { useEffect, useState } from "react";

const ToggleBTN = ({ cartData, active, setActive, scrollToProducts }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`mt-5 md:mt-16 lg:mt-24 max-w-7xl mx-auto sticky top-0 z-10 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md" : "bg-transparent py-8"
      }`}
    >
      <div className="py-4 md:py-5 lg:py-7 px-4 md:px-6 lg:px-8">
        <h1 className="text-center text-2xl font-bold md:text-4xl lg:text-6xl text-gray-900">
          Premium Digital Tools
        </h1>
        <p className="text-center py-2 md:py-5 text-gray-600">
          Choose from our curated collection of premium digital products
          designed to boost your productivity and creativity.
        </p>
      </div>

      <div className="flex gap-2 items-center justify-center my-5 md:my-8">
        <div className="border border-zinc-200 p-2 rounded-full bg-white flex">
          <button
            onClick={() => {
              setActive("active");
              scrollToProducts();
            }}
            className={`px-8 py-3 rounded-full w-40 font-bold text-sm md:text-base transition-all duration-300 ${
              active === "active"
                ? "bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-white"
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            Products
          </button>
          <button
            onClick={() => {
              setActive("cart");
            }}
            className={`px-8 py-3 rounded-full w-40 font-bold text-sm md:text-base flex items-center justify-center gap-1 transition-all duration-300 ${
              active === "cart"
                ? "bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-white"
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            Cart {cartData.length > 0 && <span>({cartData.length})</span>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ToggleBTN;
