import bannerImg from "/banner.png";
import { RiFocus2Fill } from "react-icons/ri";

const Banner = () => {
  return (
    <div className="grid md:grid-cols-2 items-center justify-center max-w-7xl mx-auto py-4 md:py-5 lg:py-7 px-4 md:px-6 lg:px-8">
      <div className="max-w-[500px] flex flex-col items-center md:items-start space-y-4 md:space-y-5 lg:space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-gradient-to-r from-[#4F39F6]/10 to-[#9514FA]/10 border border-[#4F39F6]/20">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4F39F6] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4F39F6]">
              <RiFocus2Fill className="text-[10px]" />
            </span>
          </span>
          <span className="bg-gradient-to-r from-[#4F39F6] to-[#9514FA] bg-clip-text text-transparent text-sm font-medium">
            New: AI-Powered Tools Available
          </span>
        </div>

        <h2 className="text-3xl text-center md:text-start md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
          Supercharge Your Digital Workflow
        </h2>

        <p className="text-[#627382] text-center md:text-start text-lg leading-relaxed">
          Access premium AI tools, design assets, templates, and productivity
          software—all in one place. Start creating faster today.
        </p>

        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-2">
          <button className="px-8 py-3 rounded-full bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-white font-semibold hover:shadow-lg hover:shadow-purple-200 transition-all active:scale-95">
            Explore Products
          </button>
          <button className="px-8 py-3 rounded-full border-2 border-[#4F39F6] text-[#4F39F6] font-semibold hover:bg-gradient-to-r hover:from-[#4F39F6] hover:to-[#9514FA] hover:text-white hover:border-transparent transition-all active:scale-95">
            View Pricing
          </button>
        </div>
      </div>

      <div className="relative">
        <div className="absolute -z-10 blur-3xl opacity-20 bg-gradient-to-r from-[#4F39F6] to-[#9514FA] w-full h-full rounded-full"></div>
        <img
          className="w-full max-w-sm lg:max-w-lg rounded-2xl shadow-2xl mx-auto mt-10 md:mt-0 transform hover:scale-[1.02] transition-transform duration-500"
          src={bannerImg}
          alt="Banner"
        />
      </div>
    </div>
  );
};

export default Banner;
