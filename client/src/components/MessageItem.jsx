import React from 'react';

const formatTime = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const MessageItem = ({ message, isSent }) => {
  return (
    <div className={`message-bubble-wrapper ${isSent ? 'sent' : 'received'}`}>
      <div className="message-bubble">{message.message}</div>
      <div className="message-meta">
        <span>{formatTime(message.timestamp || message.createdAt)}</span>
      </div>
    </div>
  );
};

export default MessageItem;
