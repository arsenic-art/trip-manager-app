import React from 'react';
import { Link } from 'react-router-dom';

const getStatusBadgeColor = (status) => {
  switch (status) {
    case 'PLANNED':
      return 'bg-blue-200 text-blue-800';
    case 'ONGOING':
      return 'bg-yellow-200 text-yellow-800';
    case 'COMPLETED':
      return 'bg-green-200 text-green-800';
    default:
      return 'bg-gray-200 text-gray-800';
  }
};

const TripList = ({ trips, handleDelete }) => {
  if (trips.length === 0) {
    return <p className="text-center text-gray-500 mt-8">No trips found. Try adjusting your search or filters!</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {trips.map((trip) => (
        <div key={trip.id} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300">
          <div className="p-6">
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{trip.destination}</h3>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadgeColor(trip.status)}`}>
                {trip.status}
              </span>
            </div>
            <p className="text-gray-600">
              {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
            </p>
            <p className="text-2xl font-semibold text-indigo-600 mt-4">RS {trip.price.toLocaleString()}</p>
            <div className="mt-6 flex justify-end space-x-3">
              <Link
                to={`/edit/${trip.id}`}
                className="text-sm bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded"
              >
                Edit
              </Link>
              <button
                onClick={() => handleDelete(trip.id)}
                className="text-sm bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TripList;