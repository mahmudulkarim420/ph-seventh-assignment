import { useState } from 'react';
import { MdOutlineMenu, MdClose } from 'react-icons/md';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="shadow-md border-b border-gray-300">
      <div className="max-w-6xl mx-auto px-4">
        <nav className="py-4 flex justify-between items-center">
          <h1 className="md:text-xl text-lg font-bold">CS — Ticket System</h1>

          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="text-gray-600 hover:text-purple-600">
              Home
            </a>
            <a href="#" className="text-gray-600 hover:text-purple-600">
              FAQ
            </a>
            <a href="#" className="text-gray-600 hover:text-purple-600">
              Changelog
            </a>
            <a href="#" className="text-gray-600 hover:text-purple-600">
              Blog
            </a>
            <a href="#" className="text-gray-600 hover:text-purple-600">
              Download
            </a>
            <a href="#" className="text-gray-600 hover:text-purple-600">
              Contact
            </a>
            <button className="bg-gradient-to-br from-blue-700 to-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-700 cursor-pointer font-semibold">
              + New Ticket
            </button>
          </div>

          <div
            className="block md:hidden text-3xl cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <MdClose /> : <MdOutlineMenu />}
          </div>
        </nav>

        {isOpen && (
          <div className="md:hidden flex flex-col items-start gap-4 pb-5 bg-purple-50 px-4">
            <a
              href="#"
              className="text-gray-700 text-base hover:text-purple-600"
            >
              Home
            </a>
            <a
              href="#"
              className="text-gray-700 text-base hover:text-purple-600"
            >
              FAQ
            </a>
            <a
              href="#"
              className="text-gray-700 text-base hover:text-purple-600"
            >
              Changelog
            </a>
            <a
              href="#"
              className="text-gray-700 text-base hover:text-purple-600"
            >
              Blog
            </a>
            <a
              href="#"
              className="text-gray-700 text-base hover:text-purple-600"
            >
              Download
            </a>
            <a
              href="#"
              className="text-gray-700 text-base hover:text-purple-600"
            >
              Contact
            </a>
            <button className="bg-gradient-to-br from-blue-700 to-purple-500 text-white px-4 py-2 rounded-lg w-full hover:bg-purple-700 cursor-pointer font-semibold">
              + New Ticket
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
