import React, { useState } from 'react';

const TeacherDashboard = ({ students, attendanceRecords, onAddStudent, onDeleteStudent, onMarkAttendance }) => {
  const [studentName, setStudentName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [parentMobile, setParentMobile] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [aiMessage, setAiMessage] = useState(null);

  const handleStudentFormSubmit = (e) => {
    e.preventDefault();
    onAddStudent({ id: studentId, name: studentName, parentMobile: parentMobile });
    setStudentName('');
    setStudentId('');
    setParentMobile('');
  };

  const handleGenerateSMS = (studentName, studentStatus, parentMobile) => {
    const message = `Hello, this is a message from Mauli Classes. We'd like to inform you that your child, ${studentName}, was marked as ${studentStatus} today. We kindly request you to call us if you have any questions. Thank you, Mauli Classes.`;
    setAiMessage(message);
  };

  const handleCopySMS = () => {
    navigator.clipboard.writeText(aiMessage);
    alert('SMS copied to clipboard!');
  };

  return (
    <>
      <h2 className="text-center">Teacher Dashboard</h2>
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Student Information</h3>
          <form onSubmit={handleStudentFormSubmit} className="form-container">
            <input type="text" value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="Student Name" required />
            <input type="text" value={studentId} onChange={(e) => setStudentId(e.target.value)} placeholder="Student ID" required />
            <input type="tel" value={parentMobile} onChange={(e) => setParentMobile(e.target.value)} placeholder="Parent's Mobile Number" required />
            <button type="submit" className="btn btn-success">Add Student</button>
          </form>
          <div className="overflow-x-auto mt-6">
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Parent Mobile</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.parentMobile}</td>
                    <td>
                      <button onClick={() => onDeleteStudent(student.id)} className="btn btn-danger">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="dashboard-card">
          <h3>Attendance Management</h3>
          <div className="form-container">
            <select value={selectedStudentId} onChange={(e) => setSelectedStudentId(e.target.value)}>
              <option value="">Select a Student</option>
              {students.map(student => (
                <option key={student.id} value={student.id}>{student.name}</option>
              ))}
            </select>
            <div className="flex-btn-group">
              <button onClick={() => onMarkAttendance(selectedStudentId, 'Present')} className="btn btn-primary">Mark Present</button>
              <button onClick={() => onMarkAttendance(selectedStudentId, 'Absent')} className="btn btn-danger">Mark Absent</button>
            </div>
          </div>
          <div className="overflow-x-auto mt-6">
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>AI Actions</th>
                </tr>
              </thead>
              <tbody>
                {attendanceRecords.map((record, index) => {
                  const student = students.find(s => s.id === record.studentId);
                  const statusClass = record.status.toLowerCase() === 'present' ? 'status-present' : 'status-absent';
                  if (!student) return null;
                  return (
                    <tr key={index}>
                      <td>{record.studentId}</td>
                      <td>{student.name}</td>
                      <td className={statusClass}>{record.status}</td>
                      <td>{new Date(record.date).toLocaleDateString()}</td>
                      <td>
                        <button onClick={() => handleGenerateSMS(student.name, record.status, student.parentMobile)} className="btn btn-primary">Generate SMS</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {aiMessage && (
              <div className="ai-output-container">
                <p className="ai-output-text">{aiMessage}</p>
                <button onClick={handleCopySMS} className="btn btn-success mt-4">Copy SMS</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default TeacherDashboard;