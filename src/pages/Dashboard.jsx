import React, { useState, useMemo } from 'react';
import TripList from '../components/TripList';
import SearchFilter from '../components/SearchFilter';
import Pagination from '../components/Pagination';

const TRIPS_PER_PAGE = 6;

const Dashboard = ({ trips, handleDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [sortConfig, setSortConfig] = useState({ key: 'startDate', direction: 'ascending' });
  const [currentPage, setCurrentPage] = useState(1);

  const processedTrips = useMemo(() => {
    let filtered = [...trips];

    if (filterStatus !== 'ALL') {
      filtered = filtered.filter(trip => trip.status === filterStatus);
    }

    // Search by destination
    if (searchTerm) {
      filtered = filtered.filter(trip =>
        trip.destination.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Sort
    filtered.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });

    return filtered;
  }, [trips, searchTerm, filterStatus, sortConfig]);

  // Sorting Handler
  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };
  
  // Pagination logic
  const totalPages = Math.ceil(processedTrips.length / TRIPS_PER_PAGE);
  const paginatedTrips = processedTrips.slice(
    (currentPage - 1) * TRIPS_PER_PAGE,
    currentPage * TRIPS_PER_PAGE
  );
  
  // Summary Widget Data
  const totalTrips = processedTrips.length;
  const averagePrice = totalTrips > 0 
    ? (processedTrips.reduce((acc, trip) => acc + trip.price, 0) / totalTrips).toFixed(2)
    : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="text-gray-500">Total Trips Shown</h4>
              <p className="text-2xl font-bold">{totalTrips}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="text-gray-500">Average Price</h4>
              <p className="text-2xl font-bold">RS {averagePrice}</p>
          </div>
      </div>
      
      <SearchFilter 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        handleSort={handleSort}
      />
      <TripList trips={paginatedTrips} handleDelete={handleDelete} />
      {totalPages > 1 && (
        <Pagination 
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
};

export default Dashboard;