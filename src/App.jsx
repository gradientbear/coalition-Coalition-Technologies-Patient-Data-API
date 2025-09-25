import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import PatientProfile from './components/PatientProfile';
import VitalsCard from './components/VitalsCard';
import BloodPressureChart from './components/BloodPressureChart';
import RecentActivity from './components/RecentActivity';

function App() {
  const [patientData, setPatientData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPatientData = async () => {
      try {
        // Coalition Technologies Patient Data API endpoint
        // Replace with actual API endpoint from: https://documenter.getpostman.com/view/11861104/2sA35G42ve
        const API_BASE_URL = 'https://api.coalitiontechnologies.com/patient-data';
        
        // TODO: Replace mock data with real API call
        // const response = await axios.get(`${API_BASE_URL}/patients`);
        // const jessicaData = response.data.patients.find(patient => patient.name === 'Jessica Taylor');
        
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock data structure that would come from the Coalition Technologies API
        const mockApiResponse = {
          patients: [
            {
              id: 1,
              name: 'Jessica Taylor',
              email: 'jessica.taylor@email.com',
              phone: '+1 (555) 123-4567',
              dateOfBirth: '1985-03-15',
              address: {
                street: '123 Main Street',
                city: 'New York',
                state: 'NY',
                zipcode: '10001'
              },
              vitals: {
                bloodPressure: {
                  systolic: 120,
                  diastolic: 80,
                  readings: [
                    { year: 2020, systolic: 125, diastolic: 82 },
                    { year: 2021, systolic: 122, diastolic: 79 },
                    { year: 2022, systolic: 118, diastolic: 76 },
                    { year: 2023, systolic: 120, diastolic: 80 },
                    { year: 2024, systolic: 115, diastolic: 75 }
                  ]
                },
                heartRate: 72,
                temperature: 98.6,
                weight: 140,
                height: 65,
                bmi: 23.3,
                lastUpdated: '2024-01-15T10:30:00Z'
              },
              recentActivity: [
                { 
                  id: 1,
                  date: '2024-01-15', 
                  activity: 'Blood pressure check', 
                  status: 'Normal',
                  type: 'vital_signs'
                },
                { 
                  id: 2,
                  date: '2024-01-10', 
                  activity: 'Annual physical examination', 
                  status: 'Completed',
                  type: 'examination'
                },
                { 
                  id: 3,
                  date: '2024-01-05', 
                  activity: 'Lab results review', 
                  status: 'Normal',
                  type: 'lab_results'
                }
              ],
              medicalHistory: {
                conditions: ['Hypertension (controlled)', 'Allergic rhinitis'],
                medications: ['Lisinopril 10mg daily', 'Loratadine 10mg as needed'],
                allergies: ['Penicillin', 'Shellfish']
              }
            }
          ]
        };
        
        // Find Jessica Taylor in the API response
        const jessicaData = mockApiResponse.patients.find(patient => 
          patient.name === 'Jessica Taylor'
        );
        
        if (jessicaData) {
          setPatientData(jessicaData);
        } else {
          setError('Jessica Taylor not found in patient data');
        }
        
        setLoading(false);
      } catch (err) {
        console.error('API Error:', err);
        setError('Failed to fetch patient data from Coalition Technologies API');
        setLoading(false);
      }
    };

    fetchPatientData();
  }, []);

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Loading patient data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="dashboard-content">
          <div className="content-grid">
            <div className="left-column">
              <PatientProfile patient={patientData} />
              <VitalsCard vitals={patientData.vitals} />
            </div>
            <div className="right-column">
              <BloodPressureChart data={patientData.vitals.bloodPressure.readings} />
              <RecentActivity activities={patientData.recentActivity} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;