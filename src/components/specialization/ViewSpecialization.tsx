import React, { useEffect, useState } from 'react';
import { CureWellService } from '../../services/CureWellService';
import { Specialization } from '../../types';
import { useNavigate } from 'react-router-dom';

export const ViewSpecialization: React.FC = () => {
  const [specializations, setSpecializations] = useState<Specialization[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadSpecializations();
  }, []);

  const loadSpecializations = async () => {
    try {
      setLoading(true);
      const data = await CureWellService.getAllSpecializations();
      setSpecializations(data);
      setError(null);
    } catch (err) {
      setError('Failed to load specializations');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDoctors = (code: string) => {
    navigate(`/specializations/${code}/doctors`);
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="view-specialization">
      <h2>View Specialization</h2>
      <table className="specialization-table">
        <thead>
          <tr>
            <th>Specialization Code</th>
            <th>Specialization Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {specializations.map((spec) => (
            <tr key={spec.SpecializationCode}>
              <td>{spec.SpecializationCode}</td>
              <td>{spec.SpecializationName}</td>
              <td>
                <button onClick={() => handleViewDoctors(spec.SpecializationCode)}>
                  View Doctors
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
