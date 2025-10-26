import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Plus, ArrowLeft, ArrowRight } from "lucide-react";
import { HelpCircle, GripVertical } from "lucide-react";
import Image from "../Asset/image.png";

const tabs = ["About Me", "Experiences", "Recommended"];
const images = [
  Image,
  Image,
  Image,
];

function Dashboard() {
  const [activeTab, setActiveTab] = useState("About Me");
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-[rgb(25,27,31,1)] min-h-screen relative">
        {/* Single div */}
        <div className="w-full md:w-[45%] md:ml-auto flex flex-col gap-14 p-4 md:p-8">
          <div className="flex flex-wrap bg-[#363C43] rounded-2xl pt-5 pb-5 pr-20 pl-2 text-gray-300 shadow-[7px_7px_7px_0px_rgba(0,0,0,0.5)] flex flex-col h-[43%] overflow-hidden glowing-border-bottom">
            <div className="flex flex-col h-full ml-1.5 mr-7 align-left">
              <HelpCircle
                size={18}
                className="text-gray-500 hover:text-gray-300 transition-colors cursor-pointer"
              />
              <GripVertical
                size={18}
                className="relative top-1/2 text-gray-500 hover:text-gray-300 transition-colors cursor-grab"
              />
            </div>

            {/* Tabs */}
            <div className="relative w-full flex items-center justify-between bg-[#17191C] p-1 rounded-[16px] shadow-inner mb-4 overflow-hidden">
              {tabs.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`relative flex-1 text-center px-3 py-2 rounded-[12px] text-sm font-medium transition-colors duration-300 ${
                      isActive ? "text-white" : "text-gray-400 hover:text-gray-200"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="capsule"
                        className="absolute inset-0 bg-[#363C43] rounded-[12px] shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 40,
                        }}
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>

            {/* Text Area */}
            <div className="flex-1 overflow-scroll pr-2 text-sm leading-relaxed scrollbar-thin scrollbar-thumb-[#4A4E54] scrollbar-track-[#4A4E54] hover:scrollbar-thumb-[#6B7280] scrollbar-thumb-rounded-full scrollbar-track-rounded-full">
              {activeTab === "About Me" && (
                <p>
                  Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working
                  at this awesome company for 3 years now.
                  <br />
                  <br />
                  I was born and raised in Albany, NY & have been living in Santa Carla
                  for the past 10 years with my wife Tiffany and my 4-year-old twin
                  daughters – Emma and Ella. Both of them are just starting school, so my
                  calendar is usually blocked between 9–10 AM. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vel beatae a minus quia doloribus, quidem dignissimos cum obcaecati sequi, temporibus fugiat blanditiis, consectetur repellat eius maiores voluptatum accusantium dolore ipsam.
                </p>
              )}
              {activeTab === "Experiences" && (
                <p>
                  Over the past few years, I’ve specialized in B2B sales, customer
                  retention, and team management. I love mentoring new team members.
                </p>
              )}
              {activeTab === "Recommended" && (
                <p>
                  I recommend exploring our new client engagement tools—they’ve boosted
                  our team’s performance by over 25%.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap bg-[#363C43] rounded-2xl pr-5 pt-5 pb-5 text-gray-300 shadow-[7px_7px_7px_0px_rgba(0,0,0,0.5)] flex flex-col gap-1 h-[43%] glowing-border-bottom">
            <div className="flex flex-col h-full ml-2.5 align-left w-5">
              <HelpCircle
                  size={18}
                  className="relative text-gray-500 hover:text-gray-300 transition-colors cursor-pointer"
                />
                <GripVertical
                  size={18}
                  className="relative top-1/2 -translate-y-1/2 left-0 text-gray-500 hover:text-gray-300 transition-colors cursor-grab"
                />
            </div>
            <div className="flex flex-wrap items-left w-[85%] justify-between mb-4 gap-5">
              <h2 className="text-l font-medium bg-[#17191C] px-6 py-2 rounded-xl shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)]">
                Gallery
              </h2>
              <div className="flex items-center gap-2">
                <button
                  className="flex items-center gap-2 px-5 py-2 rounded-full 
                            bg-[#2D3136] text-white font-medium text-sm
                            shadow-[0_4px_10px_rgba(1,2,3,0.8)]
                            hover:shadow-[0_0_12px_rgba(255,255,255,0.15)]
                            transition-all duration-300 ease-in-out"
                >
                  <Plus size={16} className="text-white" />
                  ADD IMAGE
                </button>
                <button onClick={() => scroll("left")}
                className="flex items-center gap-2 px-3 py-3 rounded-full 
                            bg-[#2D3136] text-white font-medium text-sm
                            shadow-[0_4px_10px_rgba(1,2,3,0.8)]
                            hover:shadow-[0_0_12px_rgba(255,255,255,0.15)]
                            transition-all duration-300 ease-in-out">
                  <ArrowLeft size={16} />
                </button>
                <button onClick={() => scroll("right")}
                className="flex items-center gap-2 px-3 py-3 rounded-full 
                            bg-[#2D3136] text-white font-medium text-sm
                            shadow-[0_4px_10px_rgba(1,2,3,0.8)]
                            hover:shadow-[0_0_12px_rgba(255,255,255,0.15)]
                            transition-all duration-300 ease-in-out">
                  <ArrowRight size={16} />
                </button>
              </div>
              <div ref={scrollRef}
              className="flex gap-4 scrollbar-thin scrollbar-thumb-[#4B5563] scrollbar-track-transparent scroll-smooth">
              {images.map((src, i) => (
                <motion.div
                  key={i}
                  whileHover={{
                    scale: 1.1,        // Scale up to 110%
                    rotate: -3,         // Tilt 3 degrees (you can adjust this)
                    originX: 0,        // Set transform origin to right (1 = 100%)
                    originY: 1         // Set transform origin to top (0 = 0%)
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="relative overflow-x-hidden rounded-2xl 
                            shadow-[0_4px_10px_rgba(0,0,0,0.6)] transition-all "
                >
                  <img
                    src={src}
                    alt={`Gallery ${i}`}
                    className="w-full h-full object-cover rounded-2xl size-full"
                  />
                </motion.div>
              ))}
            </div>
            </div>
          </div>
        </div>
    </div>
  );
}

export default Dashboard;
