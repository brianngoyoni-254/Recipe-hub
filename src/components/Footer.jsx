import React from 'react';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <p className="text-center text-sm">
        RecipeHub © {new Date().getFullYear()} — Built with React & Tailwind CSS
      </p>
    </footer>
  );
}

export default Footer;