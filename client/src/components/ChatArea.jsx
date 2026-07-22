import React, { useEffect, useRef } from 'react';
import { MessageSquare, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import Avatar from './Avatar';
import MessageItem from './MessageItem';
import MessageInput from './MessageInput';

const ChatArea = ({
  selectedUser,
  messages,
  loadingMessages,
  onSendMessage,
  onBack,
}) => {
  const { authUser } = useAuth();
  const { onlineUsers } = useSocket();
  const messagesEndRef = useRef(null);

  const isSelectedUserOnline = selectedUser
    ? onlineUsers.includes(selectedUser._id)
    : false;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (!selectedUser) {
    return (
      <div className="chat-main">
        <div className="empty-chat-state">
          <div className="empty-chat-icon">
            <MessageSquare size={36} />
          </div>
          <h2 className="empty-chat-title">Welcome to PulseChat</h2>
          <p>Select a user from the sidebar to start a real-time conversation.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-main">
      {/* Header */}
      <div className="chat-header">
        <div className="chat-user-details">
          <button
            className="btn-icon"
            onClick={onBack}
            style={{ marginRight: '0.25rem' }}
          >
            <ArrowLeft size={20} />
          </button>
          <Avatar
            src={selectedUser.profileImage}
            name={selectedUser.name}
            isOnline={isSelectedUserOnline}
            size={40}
          />
          <div>
            <div className="user-name-text">{selectedUser.name}</div>
            <div className="chat-user-status-text">
              {isSelectedUserOnline ? 'Online' : 'Offline'}
            </div>
          </div>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="messages-feed">
        {loadingMessages ? (
          <div className="empty-chat-state">
            <div className="loading-spinner"></div>
            <p style={{ marginTop: '0.75rem', fontSize: '0.9rem' }}>
              Loading messages...
            </p>
          </div>
        ) : messages.length === 0 ? (
          <div className="empty-chat-state">
            <p>No messages yet. Say hi to {selectedUser.name}! 👋</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <MessageItem
              key={msg._id || index}
              message={msg}
              isSent={msg.senderId === authUser._id}
            />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <MessageInput onSendMessage={onSendMessage} disabled={loadingMessages} />
    </div>
  );
};

export default ChatArea;
