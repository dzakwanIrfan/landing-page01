import { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container-custom py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <span className="text-primary text-2xl font-bold">ProductName</span>
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-600 hover:text-primary transition duration-300">Fitur</a>
            <a href="#testimonials" className="text-gray-600 hover:text-primary transition duration-300">Testimoni</a>
            <a href="#faq" className="text-gray-600 hover:text-primary transition duration-300">FAQ</a>
            <a href="#contact" className="btn-primary">Hubungi Kami</a>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="text-gray-600 hover:text-primary focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-4">
              <a href="#features" className="text-gray-600 hover:text-primary transition duration-300">Fitur</a>
              <a href="#testimonials" className="text-gray-600 hover:text-primary transition duration-300">Testimoni</a>
              <a href="#faq" className="text-gray-600 hover:text-primary transition duration-300">FAQ</a>
              <a href="#contact" className="btn-primary inline-block text-center">Hubungi Kami</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;