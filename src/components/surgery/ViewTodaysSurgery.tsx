import React, { useEffect, useState } from 'react';
import { CureWellService } from '../../services/CureWellService';
import { Surgery } from '../../types';
import { useNavigate } from 'react-router-dom';

export const ViewTodaysSurgery: React.FC = () => {
  const [surgeries, setSurgeries] = useState<Surgery[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadTodaysSurgeries();
  }, []);

  const loadTodaysSurgeries = async () => {
    try {
      setLoading(true);
      const data = await CureWellService.getTodaysSurgeries();
      setSurgeries(data);
      setError(null);
    } catch (err) {
      setError('Failed to load today\'s surgeries');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditSurgery = (surgeryId: number) => {
    navigate(`/surgeries/edit/${surgeryId}`);
  };

  const formatTime = (time: string) => {
    return time || 'N/A';
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="view-todays-surgery">
      <h2>View Today's Surgery</h2>
      <table className="surgery-table">
        <thead>
          <tr>
            <th>Surgery Id</th>
            <th>Doctor Id</th>
            <th>Surgery Date</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Surgery Category</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {surgeries.map((surgery) => (
            <tr key={surgery.SurgeryID}>
              <td>{surgery.SurgeryID}</td>
              <td>{surgery.DoctorID}</td>
              <td>{surgery.SurgeryDate}</td>
              <td>{formatTime(surgery.StartTime)}</td>
              <td>{formatTime(surgery.EndTime)}</td>
              <td>{surgery.SurgeryCategory}</td>
              <td>
                <button onClick={() => handleEditSurgery(surgery.SurgeryID)}>
                  Edit Surgery Time
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
