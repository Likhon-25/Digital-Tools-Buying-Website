import React from "react";
import user_png from "../../../assets/user.png";
import package_png from "../../../assets/package.png";
import rocket_png from "../../../assets/rocket.png";

const Steps = () => {
  return (
    <div className="flex flex-col items-center max-w-7xl px-4 mx-auto space-y-4 md:space-y-6 lg:space-y-8 my-20 md:my-30">
      <div className="text-center">
        <h2 className="text-2xl md:text-4xl lg:text-6xl font-bold">
          Get Started in 3 Steps
        </h2>
        <p className="text-zinc-500">
          Start using premium digital tools in minutes, not hours.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Step 1 */}
        <div className="border border-zinc-200 rounded-xl p-10 lg:p-20 flex flex-col items-center justify-center text-center relative bg-white">
          <img src={user_png} alt="User" />
          <h2 className="text-xl font-bold">Create Account</h2>
          <p className="text-zinc-500">
            Sign up for free in seconds. No credit card required to get started.
          </p>
          <div className="absolute top-4 right-4">
            <span className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-white rounded-full text-sm">
              01
            </span>
          </div>
        </div>

        {/* Step 2 */}
        <div className="border border-zinc-300 rounded-xl p-10 flex flex-col items-center justify-center text-center relative bg-white">
          <img src={package_png} alt="Package" />
          <h2 className="text-xl font-bold">Choose Products</h2>
          <p className="text-zinc-500">
            Browse our catalog and select the tools that fit your needs.
          </p>
          <div className="absolute top-4 right-4">
            <span className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-white rounded-full text-sm">
              02
            </span>
          </div>
        </div>

        {/* Step 3 */}
        <div className="border border-zinc-300 rounded-xl p-10 flex flex-col items-center justify-center text-center relative bg-white">
          <img src={rocket_png} alt="Rocket" />
          <h2 className="text-xl font-bold">Start Creating</h2>
          <p className="text-zinc-500">
            Download and start using your premium tools immediately.
          </p>
          <div className="absolute top-4 right-4">
            <span className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-white rounded-full text-sm">
              03
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Steps;
