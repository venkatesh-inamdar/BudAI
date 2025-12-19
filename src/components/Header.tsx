import { useState } from "react";
import headerLogo from "../assets/headerLogo.png";
const Header = () => {
  const headers = ["Services", "Solutions", "AIGallery", "Blogs", "FAQs"];
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };
  return (
    <div className="flex justify-between items-center px-3 sm:px-5 lg:px-8 w-full py-3 sm:py-4 border-b border-white">
      {/* Logo */}
      <div>
        <img src={headerLogo} alt="logo" width={110} height={65} />
      </div>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex justify-between items-center gap-6 lg:gap-8 bg-gray-800 rounded-2xl px-6 lg:px-8 py-4 border border-white">
        {headers.map((header) => (
          <span
            key={header}
            className="text-white text-sm lg:text-base hover:text-orange-500 transition-colors cursor-pointer"
          >
            {header}
          </span>
        ))}
      </div>

      {/* Desktop Buttons */}
      <div className="hidden lg:flex justify-between items-center gap-4 lg:gap-6">
        <button className="bg-orange-500 text-sm lg:text-base px-4 lg:px-6 py-2 lg:py-3 text-white rounded-2xl hover:bg-orange-600 transition-colors">
          Book a demo
        </button>
        <button className="bg-black text-white border border-orange-500 text-sm lg:text-base px-4 lg:px-6 py-2 lg:py-3 rounded-2xl hover:bg-gray-900 transition-colors">
          Contact
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={toggleMobileMenu}
        className="lg:hidden p-1.5 sm:p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:text-orange-500 hover:bg-orange-50/50 dark:hover:bg-orange-900/20 transition-all duration-200 active:scale-95"
        aria-label="Toggle mobile menu"
      >
        <svg
          className={`w-6 h-6 transition-transform duration-200 ${
            isMobileMenuOpen ? "rotate-90" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isMobileMenuOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {/* Mobile & Tablet Menu */}
      <div
        className={`lg:hidden fixed inset-y-0 right-0 w-64 sm:w-72 transition-transform duration-300 ease-in-out transform z-40 ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-full px-4 sm:px-6 pt-6 pb-6 space-y-2 bg-gray-900 border-l border-white mt-0 shadow-lg overflow-y-auto">
          {/* Close Button */}
          <button
            onClick={closeMobileMenu}
            className="absolute top-6 right-6 p-1.5 rounded-lg text-gray-300 hover:text-orange-500 hover:bg-orange-500/10 transition-all duration-200"
            aria-label="Close menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Mobile Navigation Links */}
          <div className="pt-8 flex flex-col gap-4 items-center justify-around">
            {headers.map((header) => (
              <div
                key={header}
                className="px-4 py-3 rounded-lg text-gray-300 hover:text-orange-500 hover:bg-orange-500/10 text-base font-medium transition-all duration-200 active:scale-95 cursor-pointer"
                onClick={closeMobileMenu}
              >
                {header}
              </div>
            ))}
          </div>

          {/* Mobile Buttons */}
          <div className="flex flex-col gap-3 pt-6 border-t border-gray-600/50">
            <button className="w-full bg-orange-500 text-base px-2 py-3 text-white rounded-lg hover:bg-orange-600 transition-colors font-medium">
              Book a demo
            </button>
            <button className="w-full bg-black text-white border border-orange-500 text-base px-2 py-3 rounded-lg hover:bg-gray-900 transition-colors font-medium">
              Contact
            </button>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={closeMobileMenu}
        />
      )}
    </div>
  );
};

export default Header;
