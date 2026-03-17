import React, { useState } from 'react';
import { CureWellService } from '../../services/CureWellService';
import { useNavigate } from 'react-router-dom';

export const AddDoctor: React.FC = () => {
  const [doctorName, setDoctorName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!doctorName.trim()) {
      setError('Name is required');
      return;
    }

    try {
      await CureWellService.addDoctor({ DoctorName: doctorName });
      setSuccess(true);
      setError(null);
      setDoctorName('');
      setTimeout(() => {
        setSuccess(false);
        navigate('/doctors');
      }, 2000);
    } catch (err) {
      setError('Failed to add doctor');
      console.error(err);
    }
  };

  const handleCancel = () => {
    navigate('/doctors');
  };

  return (
    <div className="add-doctor">
      <h2>Add a new Doctor</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="doctorName">Doctor Name:</label>
          <input
            type="text"
            id="doctorName"
            value={doctorName}
            onChange={(e) => setDoctorName(e.target.value)}
            placeholder="Enter doctor name"
          />
        </div>
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">Doctor successfully added</div>}
        <div className="form-actions">
          <button type="submit">Add Doctor</button>
          <button type="button" onClick={handleCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
};
