import React, { useState } from 'react';

const ParentDashboard = ({ students, attendanceRecords }) => {
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const selectedStudent = students.find(s => s.id === selectedStudentId);
  const childAttendance = selectedStudent ? attendanceRecords.filter(record => record.studentId === selectedStudent.id) : [];

  return (
    <>
      <h2 className="text-center">Parent Dashboard</h2>
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Select a Student</h3>
          <select value={selectedStudentId} onChange={(e) => setSelectedStudentId(e.target.value)}>
            <option value="">Select a Student</option>
            {students.map(student => (
              <option key={student.id} value={student.id}>{student.name}</option>
            ))}
          </select>
          {selectedStudent && (
            <div className="mt-4 space-y-4">
              <h4>My Child's Information</h4>
              <p><strong>Name:</strong> {selectedStudent.name}</p>
              <p><strong>Student ID:</strong> {selectedStudent.id}</p>
            </div>
          )}
        </div>

        <div className="dashboard-card">
          <h3>My Child's Attendance Record</h3>
          <div className="mt-4 overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {childAttendance.map((record, index) => {
                  const statusClass = record.status.toLowerCase() === 'present' ? 'status-present' : 'status-absent';
                  return (
                    <tr key={index}>
                      <td>{new Date(record.date).toLocaleDateString()}</td>
                      <td className={statusClass}>{record.status}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default ParentDashboard;