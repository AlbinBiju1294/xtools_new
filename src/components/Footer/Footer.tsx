import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-800">
      <div className=" flex justify-between px-40 pb-10">
        {/* Logo & Description */}
        <div className=" w-[300px]">
          <h2 className="text-2xl font-bold text-sky-600">XTools</h2>
          <p className="mt-4 text-sm text-gray-600">
            A smart toolkit offering <strong>QR Code Generation</strong> and <strong>Optical Character Recognition</strong>. Simplify data handling, one scan at a time.
          </p>
        </div>

        {/* About Us */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-3">About Us</h3>
          <ul className="text-sm space-y-2 text-gray-600">
            <li><a href="#" className="hover:text-sky-600">Our Story</a></li>
            <li><a href="#" className="hover:text-sky-600">Features</a></li>
            <li><a href="#" className="hover:text-sky-600">Technologies</a></li>
            <li><a href="#" className="hover:text-sky-600">Team</a></li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Quick Links</h3>
          <ul className="text-sm space-y-2 text-gray-600">
            <li><a href="#" className="hover:text-sky-600">Generate QR</a></li>
            <li><a href="#" className="hover:text-sky-600">Upload for OCR</a></li>
            <li><a href="#" className="hover:text-sky-600">API Docs</a></li>
            <li><a href="#" className="hover:text-sky-600">Support</a></li>
          </ul>
        </div>

        {/* Contact & QR */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Contact</h3>
          <p className="text-sm text-gray-600 mb-2">Email: support@xtools.ai</p>
          <p className="text-sm text-gray-600 mb-4">Phone: +91 98765 43210</p>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="bg-gray-200 text-sm text-center py-4 text-gray-700">
        © 2025 XTools. All rights reserved. | Built with ❤️ by the XTools Team
      </div>
    </footer>
  );
};

export default Footer;
