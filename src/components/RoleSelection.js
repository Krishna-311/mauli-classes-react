import React from 'react';

const RoleSelection = ({ onSelectTeacher, onSelectParent }) => {
  return (
    <div className="role-selection-view">
      <h2>Welcome to Mauli Classes</h2>
      <p className="text-gray-600 mb-6">Please select your role to continue.</p>
      <div className="flex-btn-group">
        <button onClick={onSelectTeacher} className="btn btn-primary">I am a Teacher</button>
        <button onClick={onSelectParent} className="btn btn-success">I am a Parent</button>
      </div>
    </div>
  );
};

export default RoleSelection;