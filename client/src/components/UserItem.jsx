import React from 'react';
import Avatar from './Avatar';

const UserItem = ({ user, isSelected, isOnline, onClick }) => {
  return (
    <div
      className={`user-item ${isSelected ? 'active' : ''}`}
      onClick={onClick}
    >
      <Avatar src={user.profileImage} name={user.name} isOnline={isOnline} />
      <div className="user-item-info">
        <div className="user-item-top">
          <span className="user-item-name">{user.name}</span>
          <span className={`status-tag ${isOnline ? 'online' : 'offline'}`}>
            {isOnline ? 'Online' : 'Offline'}
          </span>
        </div>
        <p className="user-email-text">{user.email}</p>
      </div>
    </div>
  );
};

export default UserItem;
