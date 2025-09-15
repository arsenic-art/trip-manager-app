import React from 'react';

const SearchFilter = ({ searchTerm, setSearchTerm, filterStatus, setFilterStatus, handleSort }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-6 flex flex-col md:flex-row items-center gap-4">
      <div className="w-full md:w-1/2">
        <input
          type="text"
          placeholder="Search by destination..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="w-full md:w-1/4">
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="ALL">All Statuses</option>
          <option value="PLANNED">Planned</option>
          <option value="ONGOING">Ongoing</option>
          <option value="COMPLETED">Completed</option>
        </select>
      </div>
      
      <div className="w-full md:w-auto flex gap-2">
         <button onClick={() => handleSort('price')} className="w-full md:w-auto px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300">
            Sort by Price
         </button>
         <button onClick={() => handleSort('startDate')} className="w-full md:w-auto px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300">
            Sort by Date
         </button>
      </div>
    </div>
  );
};

export default SearchFilter;