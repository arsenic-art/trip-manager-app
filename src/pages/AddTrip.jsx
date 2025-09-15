import React from 'react';
import { useNavigate } from 'react-router-dom';
import TripForm from '../components/TripForm';

const AddTrip = ({ handleAddTrip }) => {
  const navigate = useNavigate();

  const onSubmit = (data) => {
    handleAddTrip(data);
    navigate('/'); // Redirect to dashboard after adding
  };

  return <TripForm onSubmit={onSubmit} />;
};

export default AddTrip;