import React, { useEffect, useState } from "react";
import MainRoutes from "../routes/MainRoutes";
import Nav from "../components/Nav";
import CarouselLg from "../components/Carousel";
import { IoFlashOutline } from "react-icons/io5";
import Categories from "../components/Categories";


const Home = () => {

  const [time, setTime] = useState({ hours: "08", mins: "00", secs: "00" });

  useEffect(() => {
    

    const endTime = new Date().getTime() + 8 * 60 * 60 * 1000;

    const interval = setInterval(() => {
      const now = new Date().getTime();
      let diff = Math.max(0, endTime - now); 

      if (diff === 0) {
        clearInterval(interval);
        console.log("Flash sale ended!");
        return;
      }

      const hours = String(Math.floor(diff / 3600000)).padStart(2, "0");
      const mins = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
      const secs = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");

      setTime({ hours, mins, secs });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <CarouselLg />

      {/* Flash Sale Banner */}
      <div className="px-4">
        <div className="relative overflow-hidden rounded-2xl bg-[#6063EE] text-[#DFE8FF] shadow-xl">
          <div className="absolute inset-0 bg-linear-to-r from-white/10 via-white/5 to-transparent opacity-30" />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6 p-6">
            {/* Left section */}
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-white/10 backdrop-blur-md">
                <IoFlashOutline className="text-2xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Flash Sale Ending Soon</h2>
                <p className="text-[#DFE8FF]/80">
                  Up to 40% off select Electronics
                </p>
              </div>
            </div>

            {/* Timer */}
            <div className="flex gap-3">
              {[
                { value: time.hours, label: "Hours" },
                { value: time.mins, label: "Mins" },
                { value: time.secs, label: "Secs" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="w-20 text-center rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 p-3 shadow-lg"
                >
                  <h3 className="text-2xl font-bold text-white">
                    {item.value}
                  </h3>
                  <p className="text-xs text-white/70">{item.label}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button className="px-6 py-3 rounded-xl bg-white text-[#6063EE] font-semibold hover:bg-white/90 transition">
              Grab The Deal
            </button>
          </div>
        </div>
      </div>

      {/* Products Section
      <div className="px-4 mt-8">
        <h2 className="text-2xl font-bold mb-4">Featured Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {products.slice(0, 20).map((product) => ( // show first 20, adjust as needed
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-cover"
                loading="lazy"
              />
              <div className="p-3">
                <h3 className="font-semibold text-sm truncate">{product.title}</h3>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-blue-600 font-bold">${product.price}</span>
                  <span className="text-xs text-gray-500">{product.views} views</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div> */}


        <Categories/>

    </>
  );
};

export default Home;