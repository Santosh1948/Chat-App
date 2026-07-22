import React from 'react';

const Avatar = ({ src, name, isOnline, size = 42 }) => {
  const defaultSrc = `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(name || 'user')}`;

  return (
    <div className="avatar-wrapper" style={{ width: size, height: size }}>
      <img
        src={src || defaultSrc}
        alt={name || 'Avatar'}
        className="avatar-img"
        style={{ width: size, height: size }}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = defaultSrc;
        }}
      />
      {isOnline !== undefined && (
        <span className={`status-badge ${isOnline ? 'online' : 'offline'}`} />
      )}
    </div>
  );
};

export default Avatar;
