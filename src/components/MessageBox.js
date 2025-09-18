import React from 'react';

const MessageBox = ({ message, isError }) => {
  if (!message) return null;
  return (
    <div className={`message-box show ${isError ? 'error' : 'success'}`}>
      {message}
    </div>
  );
};

export default MessageBox;