import React from "react";
import { GiCheckMark } from "react-icons/gi";

const Pricing = () => {
  return (
    <div className="bg-white border-t border-gray-200 my-20 rounded-xl p-5">
      <div className="text-center my-6 md:my-8 lg:my-12 space-y-2">
        <h2 className="text-2xl md:text-4xl lg:text-6xl font-bold text-gray-900">
          Simple, Transparent Pricing
        </h2>
        <p className="text-gray-500">
          Choose the plan that fits your needs. Upgrade or downgrade anytime.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 max-w-7xl mx-auto">
        {/* Starter Plan */}
        <div className="flex flex-col justify-between border border-gray-300 rounded-xl p-4 lg:p-8 hover:border-purple-300 transition-colors">
          <div className="flex flex-col space-y-6 mb-8">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Starter</h2>
              <p className="text-gray-400 text-sm">
                Perfect for getting started
              </p>
            </div>
            <div>
              <span className="text-4xl font-bold text-gray-900">$0</span>
              <span className="text-gray-400">/month</span>
            </div>
            <div className="space-y-3">
              {[
                "Access to 10 free tools",
                "Basic templates",
                "Community support",
                "1 project per month",
              ].map((feature, i) => (
                <p
                  key={i}
                  className="flex items-center gap-3 text-gray-700 text-sm"
                >
                  <span className="bg-green-100 rounded-full p-1 flex-shrink-0">
                    <GiCheckMark className="text-green-600 text-[10px]" />
                  </span>
                  {feature}
                </p>
              ))}
            </div>
          </div>
          <button className="w-full py-3 px-6 rounded-full bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-white font-semibold hover:shadow-lg transition-all active:scale-95">
            Get Started Free
          </button>
        </div>

        {/* Pro Plan */}
        <div className="flex flex-col justify-between border border-transparent rounded-xl p-4 lg:p-8 bg-gradient-to-r from-[#4F39F6] to-[#9514FA] relative text-white shadow-xl shadow-purple-200 transform md:-translate-y-4">
          <p className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap inline-flex py-1 px-4 rounded-full bg-[#FEF3C6] text-yellow-700 text-xs font-bold uppercase tracking-wider">
            Most Popular
          </p>
          <div className="flex flex-col space-y-6 mb-8">
            <div>
              <h2 className="text-xl font-bold">Pro</h2>
              <p className="text-purple-100 text-sm">Best for professionals</p>
            </div>
            <div>
              <span className="text-4xl font-bold">$29</span>
              <span className="text-purple-100">/month</span>
            </div>
            <div className="space-y-3">
              {[
                "Access to all premium tools",
                "Unlimited templates",
                "Priority support",
                "Cloud sync",
                "Advanced analytics",
              ].map((feature, index) => (
                <p
                  key={index}
                  className="flex items-center gap-3 text-sm font-medium"
                >
                  <span className="bg-white/20 p-1 rounded-full flex-shrink-0">
                    <GiCheckMark className="text-white text-[10px]" />
                  </span>
                  {feature}
                </p>
              ))}
            </div>
          </div>
          <button className="w-full py-3 px-6 rounded-full bg-white text-[#4F39F6] font-bold hover:bg-gray-50 transition-all active:scale-95">
            Start Pro Trial
          </button>
        </div>

        {/* Enterprise Plan */}
        <div className="flex flex-col justify-between border border-gray-300 rounded-xl p-4 lg:p-8 hover:border-purple-300 transition-colors">
          <div className="flex flex-col space-y-6 mb-8">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Enterprise</h2>
              <p className="text-gray-400 text-sm">For large scale teams</p>
            </div>
            <div>
              <span className="text-4xl font-bold text-gray-900">$99</span>
              <span className="text-gray-400">/month</span>
            </div>
            <div className="space-y-3">
              {[
                "Everything in Pro",
                "Team collaboration",
                "Custom integrations",
                "Dedicated support",
                "SLA guarantee",
                "Custom branding",
              ].map((feature, i) => (
                <p
                  key={i}
                  className="flex items-center gap-3 text-gray-700 text-sm"
                >
                  <span className="bg-green-100 rounded-full p-1 flex-shrink-0">
                    <GiCheckMark className="text-green-600 text-[10px]" />
                  </span>
                  {feature}
                </p>
              ))}
            </div>
          </div>
          <button className="w-full py-3 px-6 rounded-full bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-white font-semibold hover:shadow-lg transition-all active:scale-95">
            Contact Sales
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
