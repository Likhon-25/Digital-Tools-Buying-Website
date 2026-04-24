import React, { useState } from "react";

const Navbar = ({ cartData }) => {
  const totalPrice = cartData.reduce((sum, current) => sum + current.price, 0);
  const [active, setActive] = useState("");

  return (
    <div className="bg-white shadow-sm sticky top-0 z-20">
      <div className="flex items-center justify-between max-w-7xl mx-auto py-4 md:py-5 lg:py-7 px-4 md:px-6 lg:px-8">
        <div>
          <h2 className="hidden md:block text-4xl font-bold bg-gradient-to-r from-[#4a37da] to-[#8f18eb] bg-clip-text text-transparent">
            DigiTools
          </h2>
          <div className="relative md:hidden group">
            <div
              tabIndex={0}
              role="button"
              className="p-2 hover:bg-gray-100 rounded-full cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h7"
                />
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="absolute left-0 mt-3 w-52 p-2 bg-white rounded-lg shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50"
            >
              <h2 className="text-xl font-bold ml-2 bg-gradient-to-r from-[#4F39F6] to-[#9514FA] bg-clip-text text-transparent">
                <a href="/">DigiTools</a>
              </h2>
              <li className="px-4 py-2 hover:bg-gray-100 rounded cursor-pointer">
                <a>Features</a>
              </li>
              <li className="px-4 py-2 hover:bg-gray-100 rounded cursor-pointer">
                <a>Pricing</a>
              </li>
              <li className="px-4 py-2 hover:bg-gray-100 rounded cursor-pointer">
                <a>Testimonials</a>
              </li>
              <li className="px-4 py-2 hover:bg-gray-100 rounded cursor-pointer">
                <a>FAQ</a>
              </li>
            </ul>
          </div>
        </div>

        <div>
          <ul className="hidden lg:flex items-center gap-2">
            <li>
              <button
                onClick={() => setActive("features")}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  active === "features"
                    ? "bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                Features
              </button>
            </li>
            <li>
              <button
                onClick={() => setActive("pricing")}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  active === "pricing"
                    ? "bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                Pricing
              </button>
            </li>
            <li>
              <button
                onClick={() => setActive("testimonials")}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  active === "testimonials"
                    ? "bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                Testimonials
              </button>
            </li>
            <li>
              <button
                onClick={() => setActive("FAQ")}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  active === "FAQ"
                    ? "bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                FAQ
              </button>
            </li>
          </ul>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative group">
            <div
              tabIndex={0}
              role="button"
              className="p-2 hover:bg-gray-100 rounded-full cursor-pointer relative"
            >
              <div className="flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                {cartData.length !== 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                    {cartData.length}
                  </span>
                )}
              </div>
            </div>
            <div className="absolute right-0 mt-3 w-52 bg-white rounded-lg shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 p-4">
              <span className="text-lg font-bold block">
                {cartData.length} Items
              </span>
              <span className="text-blue-500 block mb-3">
                Subtotal: ${totalPrice.toFixed(2)}
              </span>
              <button className="w-full bg-[#4F39F6] text-white py-2 rounded font-bold hover:bg-[#3e2bd4] transition-colors">
                View cart
              </button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <p className="font-bold cursor-pointer hover:text-[#4F39F6] px-2">
              Login
            </p>
            <button className="px-4 py-2 rounded bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-white font-medium hover:opacity-90 transition-opacity">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
