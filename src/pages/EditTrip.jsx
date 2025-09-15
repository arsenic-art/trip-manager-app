import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TripForm from '../components/TripForm';

const EditTrip = ({ trips, handleUpdateTrip }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const tripToEdit = trips.find(trip => trip.id === parseInt(id));

  const onSubmit = (data) => {
    handleUpdateTrip(parseInt(id), data);
    navigate('/'); // Redirect to dashboard after editing
  };
  
  if (!tripToEdit) {
    return <p className="text-center mt-8">Trip not found!</p>;
  }

  return <TripForm onSubmit={onSubmit} defaultValues={tripToEdit} isEdit={true} />;
};

export default EditTrip;