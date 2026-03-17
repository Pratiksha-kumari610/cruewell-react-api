import React, { useState, useEffect } from 'react';
import { CureWellService } from '../../services/CureWellService';
import { useNavigate, useParams } from 'react-router-dom';

export const UpdateSurgery: React.FC = () => {
  const [surgeryId, setSurgeryId] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [surgeryDate, setSurgeryDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [surgeryCategory, setSurgeryCategory] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const params = useParams<{ id: string }>();

  useEffect(() => {
    if (params.id) {
      loadSurgery(parseInt(params.id));
    }
  }, [params.id]);

  const loadSurgery = async (id: number) => {
    try {
      const surgery = await CureWellService.getSurgeryById(id);
      setSurgeryId(id.toString());
      setDoctorId(surgery.DoctorID.toString());
      setSurgeryDate(surgery.SurgeryDate);
      setStartTime(surgery.StartTime);
      setEndTime(surgery.EndTime);
      setSurgeryCategory(surgery.SurgeryCategory);
    } catch (err) {
      setError('Failed to load surgery');
      console.error(err);
    }
  };

  const validateForm = () => {
    if (!startTime) {
      setError('Start Time is required');
      return false;
    }
    if (!endTime) {
      setError('End Time is required');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      const id = parseInt(surgeryId);
      await CureWellService.updateSurgery(id, {
        SurgeryID: id,
        DoctorID: parseInt(doctorId),
        SurgeryDate: surgeryDate,
        StartTime: startTime,
        EndTime: endTime,
        SurgeryCategory: surgeryCategory,
      });
      setSuccess(true);
      setError(null);
      setTimeout(() => {
        navigate('/surgeries/today');
      }, 2000);
    } catch (err) {
      setError('Failed to update surgery');
      console.error(err);
    }
  };

  const handleCancel = () => {
    navigate('/surgeries/today');
  };

  return (
    <div className="update-surgery">
      <h2>Update Surgery</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="surgeryId">Surgery Id:</label>
          <input
            type="text"
            id="surgeryId"
            value={surgeryId}
            readOnly
            disabled
          />
        </div>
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
          <label htmlFor="surgeryDate">Surgery Date:</label>
          <input
            type="text"
            id="surgeryDate"
            value={surgeryDate}
            readOnly
            disabled
          />
        </div>
        <div className="form-group">
          <label htmlFor="startTime">Start Time(24 Hours Format):</label>
          <input
            type="time"
            id="startTime"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="endTime">End Time(24 Hours Format):</label>
          <input
            type="time"
            id="endTime"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="surgeryCategory">Surgery Category:</label>
          <input
            type="text"
            id="surgeryCategory"
            value={surgeryCategory}
            readOnly
            disabled
          />
        </div>
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">Surgery updated successfully</div>}
        <div className="form-actions">
          <button type="submit">Update</button>
          <button type="button" onClick={handleCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
};
