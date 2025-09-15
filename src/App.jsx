import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { initialTrips } from './data/trips';

import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import AddTrip from './pages/AddTrip';
import EditTrip from './pages/EditTrip';

function App() {
  const [trips, setTrips] = useState(initialTrips);

  const handleAddTrip = (newTripData) => {
    const newTrip = {
      ...newTripData,
      id: Date.now(), 
    };
    setTrips(prevTrips => [newTrip, ...prevTrips]);
  };

  // UPDATE: Update an existing trip
  const handleUpdateTrip = (id, updatedTripData) => {
    setTrips(prevTrips =>
      prevTrips.map(trip => (trip.id === id ? { ...trip, ...updatedTripData } : trip))
    );
  };

  // DELETE: Remove a trip
  const handleDeleteTrip = (id) => {
    if(window.confirm('Are you sure you want to delete this trip?')) {
      setTrips(prevTrips => prevTrips.filter(trip => trip.id !== id));
    }
  };

  return (
    <Router>
      <div className="bg-gray-100 min-h-screen">
        <Navbar />
        <main className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<Dashboard trips={trips} handleDelete={handleDeleteTrip} />} />
            <Route path="/add" element={<AddTrip handleAddTrip={handleAddTrip} />} />
            <Route path="/edit/:id" element={<EditTrip trips={trips} handleUpdateTrip={handleUpdateTrip} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;