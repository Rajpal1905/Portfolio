import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate()
  return (
    <nav className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md text-white z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Name */}
        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          Raj&nbsp;Pal
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-lg">
          <li>
            <button
              onClick={()=> navigate("/")}
              className="hover:text-purple-400 transition-colors duration-200 "
            >
              Home
            </button>
          </li>
          <li>
            <a
              href="https://drive.google.com/file/d/1S-xOGt0Fm_mS0Jfdls5ZdpgYnH3czug5/view?usp=sharing"
              target="_blank"
              className="hover:text-purple-400 transition-colors duration-200"
            >
              Resume
            </a>
          </li>
          <li>
            <button
              onClick={()=>navigate("/projects")}
              className="hover:text-purple-400 transition-colors duration-200"
            >
              Projects
            </button>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black/95 border-t border-gray-800">
          <ul className="flex flex-col items-center py-6 space-y-4 text-lg">
            <li>
              <a
                href="#home"
                onClick={() => setIsOpen(false)}
                className="hover:text-purple-400 transition-colors duration-200"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#resume"
                onClick={() => setIsOpen(false)}
                className="hover:text-purple-400 transition-colors duration-200"
              >
                Resume
              </a>
            </li>
            <li>
              <a
                href="#projects"
                onClick={() => setIsOpen(false)}
                className="hover:text-purple-400 transition-colors duration-200"
              >
                Projects
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
