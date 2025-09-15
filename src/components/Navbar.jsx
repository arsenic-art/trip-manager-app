import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gray-800 p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-white text-2xl font-bold">
          ✈️ TripManager
        </Link>
        <Link
          to="/add"
          className="bg-indigo-600 text-white hover:bg-indigo-500 font-bold py-2 px-4 rounded transition duration-300"
        >
          + Add New Trip
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;