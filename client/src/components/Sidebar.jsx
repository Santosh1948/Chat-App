import React, { useState } from 'react';
import { Search, LogOut, MessageSquare, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import Avatar from './Avatar';
import UserItem from './UserItem';

const Sidebar = ({ users, selectedUser, onSelectUser, isMobileOpen }) => {
  const { authUser, logout } = useAuth();
  const { onlineUsers } = useSocket();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterOnline, setFilterOnline] = useState(false);

  const isUserOnline = (userId) => onlineUsers.includes(userId);

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase());
    if (filterOnline) {
      return matchesSearch && isUserOnline(u._id);
    }
    return matchesSearch;
  });

  return (
    <aside className={`sidebar ${!isMobileOpen ? 'hidden-mobile' : ''}`}>
      {/* Header */}
      <div className="sidebar-header">
        <div className="user-profile-summary">
          <Avatar
            src={authUser?.profileImage}
            name={authUser?.name}
            isOnline={true}
          />
          <div>
            <div className="user-name-text">{authUser?.name}</div>
            <div className="user-email-text">{authUser?.email}</div>
          </div>
        </div>
        <button className="btn-icon" onClick={logout} title="Logout">
          <LogOut size={18} />
        </button>
      </div>

      {/* Search & Filter */}
      <div className="sidebar-search">
        <div className="search-input-wrapper">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search conversations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div
          style={{
            display: 'flex',
            justify: 'space-between',
            alignItems: 'center',
            marginTop: '0.75rem',
            padding: '0 0.25rem',
          }}
        >
          <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 500 }}>
            Contacts ({filteredUsers.length})
          </span>
          <button
            onClick={() => setFilterOnline(!filterOnline)}
            style={{
              background: filterOnline ? 'rgba(34, 197, 94, 0.15)' : 'transparent',
              color: filterOnline ? '#4ade80' : '#94a3b8',
              border: 'none',
              fontSize: '0.75rem',
              fontWeight: 500,
              padding: '0.2rem 0.5rem',
              borderRadius: '0.3rem',
              cursor: 'pointer',
            }}
          >
            {filterOnline ? '● Online Only' : 'Show All'}
          </button>
        </div>
      </div>

      {/* User List */}
      <div className="user-list">
        {filteredUsers.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '2rem 1rem',
              color: '#94a3b8',
              fontSize: '0.9rem',
            }}
          >
            No users found
          </div>
        ) : (
          filteredUsers.map((user) => (
            <UserItem
              key={user._id}
              user={user}
              isSelected={selectedUser?._id === user._id}
              isOnline={isUserOnline(user._id)}
              onClick={() => onSelectUser(user)}
            />
          ))
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
