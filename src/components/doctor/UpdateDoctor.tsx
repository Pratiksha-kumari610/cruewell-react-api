import React, { useState, useEffect } from 'react';
import { CureWellService } from '../../services/CureWellService';
import { useNavigate, useParams } from 'react-router-dom';

export const UpdateDoctor: React.FC = () => {
  const [doctorId, setDoctorId] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const params = useParams<{ id: string }>();

  useEffect(() => {
    if (params.id) {
      loadDoctor(parseInt(params.id));
    }
  }, [params.id]);

  const loadDoctor = async (id: number) => {
    try {
      const doctor = await CureWellService.getDoctorById(id);
      setDoctorId(id.toString());
      setDoctorName(doctor.DoctorName);
    } catch (err) {
      setError('Failed to load doctor');
      console.error(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!doctorName.trim()) {
      setError('Name is required');
      return;
    }

    try {
      const id = parseInt(doctorId);
      await CureWellService.updateDoctorDetails(id, doctorName);
      setSuccess(true);
      setError(null);
      setTimeout(() => {
        navigate('/doctors');
      }, 2000);
    } catch (err) {
      setError('Failed to update doctor');
      console.error(err);
    }
  };

  const handleCancel = () => {
    navigate('/doctors');
  };

  return (
    <div className="update-doctor">
      <h2>Update Doctor</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="doctorId">Doctor Id:</label>
          <input
            type="text"
            id="doctorId"
            value={doctorId}
            readOnly
            disabled
          />
        </div>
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
        {success && <div className="success-message">Doctor details updated successfully</div>}
        <div className="form-actions">
          <button type="submit">Update</button>
          <button type="button" onClick={handleCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
};
