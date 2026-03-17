import React, { useEffect, useState } from 'react';
import { CureWellService } from '../../services/CureWellService';
import { Doctor } from '../../types';
import { useNavigate } from 'react-router-dom';

export const ViewDoctor: React.FC = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      setLoading(true);
      const data = await CureWellService.getAllDoctors();
      setDoctors(data);
      setError(null);
    } catch (err) {
      setError('Failed to load doctors');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditDoctor = (doctorId: number) => {
    navigate(`/doctors/edit/${doctorId}`);
  };

  const handleDeleteDoctor = async (doctorId: number) => {
    if (window.confirm('Are you sure you want to delete this doctor?')) {
      try {
        await CureWellService.deleteDoctor(doctorId);
        loadDoctors();
      } catch (err) {
        setError('Failed to delete doctor');
        console.error(err);
      }
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="view-doctor">
      <h2>View Doctor</h2>
      <table className="doctor-table">
        <thead>
          <tr>
            <th>Doctor ID</th>
            <th>Doctor Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((doctor) => (
            <tr key={doctor.DoctorID}>
              <td>{doctor.DoctorID}</td>
              <td>{doctor.DoctorName}</td>
              <td>
                <button onClick={() => handleEditDoctor(doctor.DoctorID)}>
                  Edit Doctor Details
                </button>
                <button onClick={() => handleDeleteDoctor(doctor.DoctorID)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
