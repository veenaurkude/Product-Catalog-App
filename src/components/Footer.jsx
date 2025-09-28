import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 text-center py-4 mt-6">
      &copy; {new Date().getFullYear()} Product Catalog App. All rights
      reserved.
    </footer>
  );
};

export default Footer;
