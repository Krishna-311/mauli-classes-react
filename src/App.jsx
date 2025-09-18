import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import RoleSelection from './components/RoleSelection';
import TeacherDashboard from './components/TeacherDashboard';
import ParentDashboard from './components/ParentDashboard';
import MessageBox from './components/MessageBox';
import './App.css';

function App() {
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem('students');
    return savedStudents ? JSON.parse(savedStudents) : [
      { id: 'STU001', name: 'Krishna', parentMobile: '9876543210' },
      { id: 'STU002', name: 'Rohan', parentMobile: '9988776655' }
    ];
  });
  const [attendanceRecords, setAttendanceRecords] = useState(() => {
    const savedAttendance = localStorage.getItem('attendanceRecords');
    return savedAttendance ? JSON.parse(savedAttendance) : [];
  });
  const [currentView, setCurrentView] = useState('role-selection');
  const [message, setMessage] = useState(null);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('attendanceRecords', JSON.stringify(attendanceRecords));
  }, [attendanceRecords]);

  const showMessage = (msg, error = false) => {
    setMessage(msg);
    setIsError(error);
    setTimeout(() => {
      setMessage(null);
    }, 3000);
  };

  const handleLogout = () => {
    setCurrentView('role-selection');
  };

  const handleAddStudent = (newStudent) => {
    if (students.some(s => s.id === newStudent.id)) {
      showMessage('Student ID already exists!', true);
      return;
    }
    setStudents([...students, newStudent]);
    showMessage('Student added successfully.');
  };

  const handleDeleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
    setAttendanceRecords(attendanceRecords.filter(r => r.studentId !== id));
    showMessage('Student deleted successfully.');
  };

  const handleMarkAttendance = (studentId, status) => {
    if (!studentId) {
      showMessage('Please select a student.', true);
      return;
    }
    const today = new Date().toLocaleDateString();
    const existingRecordIndex = attendanceRecords.findIndex(
      record => record.studentId === studentId && new Date(record.date).toLocaleDateString() === today
    );

    if (existingRecordIndex !== -1) {
      const updatedRecords = [...attendanceRecords];
      updatedRecords[existingRecordIndex].status = status;
      setAttendanceRecords(updatedRecords);
    } else {
      const newRecord = {
        studentId: studentId,
        status: status,
        date: new Date().toISOString(),
      };
      setAttendanceRecords([...attendanceRecords, newRecord]);
    }
    showMessage(`Attendance marked as ${status.toLowerCase()}.`);
  };

  return (
    <div className="app-container">
      {message && <MessageBox message={message} isError={isError} />}
      {currentView === 'role-selection' && (
        <RoleSelection onSelectTeacher={() => setCurrentView('teacher')} onSelectParent={() => setCurrentView('parent')} />
      )}
      {(currentView === 'teacher' || currentView === 'parent') && (
        <div className="main-app-container">
          <Header onLogout={handleLogout} />
          <main>
            {currentView === 'teacher' && (
              <TeacherDashboard
                students={students}
                attendanceRecords={attendanceRecords}
                onAddStudent={handleAddStudent}
                onDeleteStudent={handleDeleteStudent}
                onMarkAttendance={handleMarkAttendance}
              />
            )}
            {currentView === 'parent' && (
              <ParentDashboard students={students} attendanceRecords={attendanceRecords} />
            )}
          </main>
        </div>
      )}
    </div>
  );
}

export default App;