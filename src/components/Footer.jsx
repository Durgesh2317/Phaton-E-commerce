import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // ✅ Newsletter submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      // ✅ Get user IP address (browser-safe)
      const ipResponse = await fetch("https://api.ipify.org?format=json");
      const ipData = await ipResponse.json();
      const ip = ipData.ip;

      // ✅ Get current page path
      const page = window.location.pathname;

      // ✅ Prepare data for Google Apps Script
      const data = { email, ip, page };

      // ✅ Send POST request to Google Apps Script
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbwAKCeb5TqlM_pAhQjQb4QjjDNRop1XY-TSVbUIr2045xAApyWIyg3_gajrGY6s5EI4vw/exec",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        },
      );

      if (response.ok) {
        setMessage("✅ Thank you for subscribing!");
        setEmail("");
      } else {
        setMessage("⚠️ Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Newsletter error:", error);
      setMessage("❌ Failed to send. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-black text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Newsletter Section */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-10 gap-8">
          <div className="md:w-1/3">
            <h2 className="text-2xl font-bold text-white mb-3">Phaton</h2>
            <p className="text-sm text-gray-400 mb-1">Subscribe to Updates</p>
            <p className="text-xs text-gray-400">
              Stay informed about our latest digital products and offers.
            </p>
          </div>

          {/* Newsletter Form */}
          <div className="w-full md:w-2/3 max-w-lg">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email Here"
                required
                className="flex-1 px-3 py-2 text-sm bg-transparent border border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
              />

              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2 cursor-pointer bg-blue-700 hover:bg-gray-600 text-white text-sm rounded-md transition disabled:opacity-70"
              >
                {loading ? "Submitting..." : "Join"}
              </button>
            </form>

            {message && <p className="text-xs mt-2 text-gray-400">{message}</p>}

            <p className="text-xs text-gray-500 mt-2">
              By subscribing, you accept our Privacy Policy and Terms.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mb-10"></div>

        {/* Footer Links (unchanged) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-3">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/contact">Help Center</Link>
              </li>
              <li>
                <Link to="/contact">FAQs</Link>
              </li>
              <li>
                <Link to="/contact">Report a Bug</Link>
              </li>
              <li>
                <Link to="/contact">Request a Feature</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Contact Us</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:support@example.com">support@example.com</a>
              </li>
              <li>
                <Link to="/contact">+1 234 567 890</Link>
              </li>
              <li>
                <Link to="/contact">123 Business Street</Link>
              </li>
              <li>
                <Link to="/contact">New York, USA</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-3">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="#">Blog Posts</Link>
              </li>
              <li>
                <Link to="#">Case Studies</Link>
              </li>
              <li>
                <Link to="#">Webinars</Link>
              </li>
              <li>
                <Link to="#">Ebooks</Link>
              </li>
              <li>
                <Link to="#">Guides</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-3">Community</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/contact">Help Center</Link>
              </li>
              <li>
                <Link to="#">Live Chat</Link>
              </li>
              <li>
                <Link to="/contact">Feedback</Link>
              </li>
              <li>
                <Link to="#">Forum</Link>
              </li>
              <li>
                <Link to="#">Stay Connected</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-3">Updates</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/contact">Email Newsletter</Link>
              </li>
              <li>
                <Link to="#">Latest Updates</Link>
              </li>
              <li>
                <Link to="#">Special Offers</Link>
              </li>
              <li>
                <Link to="#">Product News</Link>
              </li>
              <li>
                <Link to="#">Exclusive Content</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-3">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/contact">Terms of Use</Link>
              </li>
              <li>
                <Link to="#">Cookie Policy</Link>
              </li>
              <li>
                <Link to="#">User Agreement</Link>
              </li>
              <li>
                <Link to="/contact">Data Protection</Link>
              </li>
              <li>
                <Link to="#">Credits</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Phaton. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
