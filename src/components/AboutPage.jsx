import React from "react";
import Footer from "./Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-hidden">
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-blue-600 mb-4">About Us</h1>
          <p className="text-gray-600 max-w-2xl text-sm sm:text-base">
            Welcome to Phaton – a digital product store designed to simplify how you create, share,
            and grow online. From ebooks to web tools, we provide the essentials for professionals
            and growing creators. Fast, secure, and reliable, Phaton empowers your process and
            creativity with tools to inspire innovation while enhancing productivity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                title: "1. Who We Are",
                text: "We are a passionate team of designers and developers committed to building modern digital experiences that truly connect with people.",
              },
              {
                title: "2. Our Mission",
                text: "Our mission is to empower businesses with innovative solutions that simplify processes, enhance engagement, and drive growth.",
              },
              {
                title: "3. What We Do",
                text: "From web applications to mobile apps, we craft products that are user-friendly, scalable, and tailored to meet your unique needs.",
              },
              {
                title: "4. Our Values",
                text: "We believe in transparency, creativity, and collaboration—delivering quality work while building lasting partnerships.",
              },
            ].map((item, id) => (
              <div
                key={id}
                className="bg-gray-50 border border-gray-300 rounded-lg p-6 shadow-sm hover:shadow-md transition duration-300"
              >
                <h2 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h2>
                <p className="text-sm text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 overflow-hidden">
            {[
              "https://images.pexels.com/photos/28948225/pexels-photo-28948225/free-photo-of-hand-holding-e-reader-displaying-text-on-yellow-background.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
              "https://www.dice.com/binaries/medium/content/gallery/dice/insights/2024/03/adobestock_555498374.jpeg",
              "https://static.wixstatic.com/media/b31d161c2d5b4abf8c9d06c62e5fe2ff.jpg/v1/fill/w_568,h_378,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/b31d161c2d5b4abf8c9d06c62e5fe2ff.jpg",
              "https://www.devicemagic.com/wp-content/uploads/2021/06/mobile-apps-1-scaled.jpg",
            ].map((src, i) => (
              <div key={i} className="rounded-lg overflow-hidden w-full h-40 sm:h-48 md:h-56">
                <img
                  src={src}
                  alt={`Image ${i}`}
                  className="rounded-lg object-cover w-full h-full transition-transform duration-300 ease-in-out hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
