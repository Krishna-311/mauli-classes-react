import React from 'react';

const Header = ({ onLogout }) => {
  return (
    <header>
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-2 md:mb-0">Mauli Classes</h1>
      <button onClick={onLogout} className="btn btn-red">Log Out</button>
    </header>
  );
};

export default Header;