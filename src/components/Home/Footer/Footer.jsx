import React from "react";
import { AiFillInstagram } from "react-icons/ai";
import { BsTwitterX } from "react-icons/bs";
import { FaFacebookSquare } from "react-icons/fa";

const Footer = () => {
  return (
    <div>
      <footer className="bg-[#2a323c] p-10">
        <div className="flex flex-col md:flex-row justify-between max-w-7xl mx-auto text-[#a6adbb] gap-8">
          <nav className="max-w-[300px] flex flex-col gap-2">
            <h6 className="font-bold uppercase opacity-60 mb-2">DigitTools</h6>
            <p className="text-sm">
              Premium digital tools for creators, professionals, and businesses.
              Work smarter with our suite of powerful tools.
            </p>
          </nav>

          <nav className="flex flex-col gap-2">
            <h6 className="font-bold uppercase opacity-60 mb-2">Product</h6>
            <a className="hover:underline cursor-pointer">Features</a>
            <a className="hover:underline cursor-pointer">Pricing</a>
            <a className="hover:underline cursor-pointer">Templates</a>
            <a className="hover:underline cursor-pointer">Integrations</a>
          </nav>

          <nav className="flex flex-col gap-2">
            <h6 className="font-bold uppercase opacity-60 mb-2">Company</h6>
            <a className="hover:underline cursor-pointer">About</a>
            <a className="hover:underline cursor-pointer">Blog</a>
            <a className="hover:underline cursor-pointer">Careers</a>
            <a className="hover:underline cursor-pointer">Press</a>
          </nav>

          <nav className="flex flex-col gap-2">
            <h6 className="font-bold uppercase opacity-60 mb-2">Resources</h6>
            <a className="hover:underline cursor-pointer">Documentation</a>
            <a className="hover:underline cursor-pointer">Help Center</a>
            <a className="hover:underline cursor-pointer">Community</a>
            <a className="hover:underline cursor-pointer">Contact</a>
          </nav>

          <nav className="flex flex-col gap-2">
            <h6 className="font-bold uppercase opacity-60 mb-2">
              Social Links
            </h6>
            <div className="flex gap-2">
              <a href="#">
                <AiFillInstagram className="text-3xl p-1 bg-white rounded-full text-black transition-all duration-500 ease-in-out hover:scale-125 hover:shadow-2xl hover:bg-gradient-to-r hover:from-[#4F39F6] hover:to-[#9514FA] hover:text-white" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61583826647447"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookSquare className="text-3xl p-1 bg-white rounded-full text-black transition-all duration-500 ease-in-out hover:scale-125 hover:shadow-2xl hover:bg-gradient-to-r hover:from-[#4F39F6] hover:to-[#9514FA] hover:text-white" />
              </a>
              <a
                href="https://x.com/amirislambd313"
                target="_blank"
                rel="noopener noreferrer"
              >
                <BsTwitterX className="text-3xl p-1 bg-white rounded-full text-black transition-all duration-500 ease-in-out hover:scale-125 hover:shadow-2xl hover:bg-gradient-to-r hover:from-[#4F39F6] hover:to-[#9514FA] hover:text-white" />
              </a>
            </div>
          </nav>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
