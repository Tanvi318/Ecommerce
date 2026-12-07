import {
  FaShoppingBag,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-20 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white">

      <div className="max-w-7xl mx-auto px-8 py-14">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}

          <div>

            <div className="flex items-center gap-3">

              <FaShoppingBag className="text-4xl text-blue-400" />

              <h2 className="text-3xl font-bold">
                E-Commerce
              </h2>

            </div>

            <p className="text-gray-300 mt-5 leading-8">

              Shop premium products using reward points.
              Enjoy a secure, fast and seamless shopping
              experience with exciting deals every day.

            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-300">

              <li>
                <Link
                  to="/"
                  className="hover:text-blue-400 transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/products"
                  className="hover:text-blue-400 transition"
                >
                  Products
                </Link>
              </li>

              <li>
                <Link
                  to="/cart"
                  className="hover:text-blue-400 transition"
                >
                  Cart
                </Link>
              </li>

              <li>
                <Link
                  to="/orders"
                  className="hover:text-blue-400 transition"
                >
                  Orders
                </Link>
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Contact Us
            </h3>

            <div className="space-y-4 text-gray-300">

              <div className="flex items-center gap-3">

                <FaPhoneAlt className="text-blue-400" />

                <span>+91 98765 43210</span>

              </div>

              <div className="flex items-center gap-3">

                <FaEnvelope className="text-blue-400" />

                <span>support@ecommerce.com</span>

              </div>

              <div className="flex items-center gap-3">

                <FaMapMarkerAlt className="text-blue-400" />

                <span>Indore, Madhya Pradesh</span>

              </div>

            </div>

          </div>

          {/* Social */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Follow Us
            </h3>

            <p className="text-gray-300 mb-5">

              Stay connected with us on social media.

            </p>

            <div className="flex gap-4">

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-pink-600 hover:bg-pink-500 flex items-center justify-center transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-sky-500 hover:bg-sky-400 flex items-center justify-center transition"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-blue-700 hover:bg-blue-600 flex items-center justify-center transition"
              >
                <FaLinkedinIn />
              </a>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-400 text-center">

            © {new Date().getFullYear()} E-Commerce.
            All Rights Reserved.

          </p>

          <div className="flex gap-6 text-gray-400">

            <a href="#" className="hover:text-white transition">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-white transition">
              Terms & Conditions
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;