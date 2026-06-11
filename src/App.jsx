import { useState } from 'react'
import './App.css'
import React from "react";
import {
  ShoppingCart,
  Smartphone,
  Laptop,
  ShieldCheck,
  Truck,
  Headphones,
  ArrowRight,
} from "lucide-react";

const App = () => {
  return (
    <div className="bg-[#050816] text-white min-h-screen overflow-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-black tracking-wide">
            Vincy<span className="text-violet-400">Shop</span>
          </h1>

          <div className="hidden md:flex gap-8 text-sm text-gray-300">
            <a href="#">Products</a>
            <a href="#">Categories</a>
            <a href="#">Deals</a>
            <a href="#">Support</a>
          </div>

          <button className="bg-violet-500 hover:bg-violet-600 transition px-5 py-2 rounded-full flex items-center gap-2 shadow-lg shadow-violet-500/30">
            <ShoppingCart size={18} />
            Cart
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative pt-40 pb-24 px-6">
        {/* BACKGROUND GLOW */}
        <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-violet-600 rounded-full blur-[140px] opacity-30"></div>

        <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-cyan-500 rounded-full blur-[140px] opacity-20"></div>

        {/* GRID */}
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <p className="text-sm text-gray-300">
                Trusted by 12,000+ customers
              </p>
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              The Future Of
              <span className="block bg-gradient-to-r from-violet-400 to-cyan-400 text-transparent bg-clip-text">
                Smart Shopping
              </span>
            </h1>

            <p className="mt-6 text-gray-400 text-lg leading-relaxed max-w-xl">
              Discover premium electronics, modern gadgets, and lifestyle
              products with lightning-fast delivery and unbeatable deals.
            </p>

            {/* CTA */}
            <div className="mt-10 flex flex-wrap gap-4">
              <button className="bg-violet-500 hover:scale-105 transition-all duration-300 px-7 py-4 rounded-2xl font-semibold flex items-center gap-2 shadow-2xl shadow-violet-500/30">
                Shop Now
                <ArrowRight size={18} />
              </button>

              <button className="border border-white/10 bg-white/5 hover:bg-white/10 transition px-7 py-4 rounded-2xl">
                Explore Products
              </button>
            </div>

            {/* FEATURES */}
            <div className="mt-14 grid grid-cols-3 gap-6">
              <div>
                <Truck className="text-cyan-400 mb-2" />
                <p className="text-sm text-gray-400">Fast Delivery</p>
              </div>

              <div>
                <ShieldCheck className="text-violet-400 mb-2" />
                <p className="text-sm text-gray-400">Secure Payment</p>
              </div>

              <div>
                <Headphones className="text-pink-400 mb-2" />
                <p className="text-sm text-gray-400">24/7 Support</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative h-[600px] flex items-center justify-center">
            {/* BIG GLASS CARD */}
            <div className="absolute w-[420px] h-[420px] rounded-[40px] bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-2xl shadow-2xl rotate-6"></div>

            {/* FLOATING PRODUCT CARDS */}
            <div className="relative z-10 space-y-6">
              <div className="bg-white/10 border border-white/10 backdrop-blur-xl rounded-3xl p-6 w-[320px] hover:scale-105 transition duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Smartphones</p>
                    <h3 className="text-2xl font-bold mt-2">
                      Galaxy Ultra
                    </h3>
                  </div>

                  <Smartphone size={50} className="text-violet-400" />
                </div>

                <button className="mt-6 bg-violet-500 px-4 py-2 rounded-xl text-sm">
                  Buy Now
                </button>
              </div>

              <div className="ml-16 bg-white/10 border border-white/10 backdrop-blur-xl rounded-3xl p-6 w-[280px] hover:scale-105 transition duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Laptops</p>
                    <h3 className="text-2xl font-bold mt-2">MacBook Pro</h3>
                  </div>

                  <Laptop size={50} className="text-cyan-400" />
                </div>

                <button className="mt-6 bg-cyan-500 px-4 py-2 rounded-xl text-sm">
                  Explore
                </button>
              </div>
            </div>

            {/* FLOATING CIRCLES */}
            <div className="absolute top-12 right-10 w-24 h-24 rounded-full border border-violet-400/20"></div>

            <div className="absolute bottom-10 left-10 w-16 h-16 rounded-full bg-cyan-400/20 blur-xl"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default App;
