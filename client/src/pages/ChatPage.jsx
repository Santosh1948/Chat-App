import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import ChatArea from '../components/ChatArea';
import { getUsers, getMessages, sendMessage } from '../services/api';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';

const ChatPage = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(true);

  const { socket } = useSocket();
  const { authUser } = useAuth();

  // Fetch users list
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoadingUsers(true);
        const res = await getUsers();
        setUsers(res.data);
      } catch (error) {
        console.error('Failed to load users', error);
      } finally {
        setLoadingUsers(false);
      }
    };

    fetchUsers();
  }, []);

  // Fetch messages when a user is selected
  useEffect(() => {
    if (!selectedUser) return;

    const fetchChatHistory = async () => {
      try {
        setLoadingMessages(true);
        const res = await getMessages(selectedUser._id);
        setMessages(res.data);
      } catch (error) {
        console.error('Failed to load message history', error);
      } finally {
        setLoadingMessages(false);
      }
    };

    fetchChatHistory();
  }, [selectedUser]);

  // Listen to Socket.IO real-time incoming messages
  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (newMessage) => {
      if (
        selectedUser &&
        (newMessage.senderId === selectedUser._id ||
          newMessage.receiverId === selectedUser._id)
      ) {
        setMessages((prevMessages) => [...prevMessages, newMessage]);
      }
    };

    socket.on('newMessage', handleNewMessage);

    return () => {
      socket.off('newMessage', handleNewMessage);
    };
  }, [socket, selectedUser]);

  const handleSelectUser = (user) => {
    setSelectedUser(user);
    setIsMobileOpen(false);
  };

  const handleSendMessage = async (text) => {
    if (!selectedUser) return;

    try {
      const res = await sendMessage(selectedUser._id, { message: text });
      setMessages((prevMessages) => [...prevMessages, res.data]);
    } catch (error) {
      console.error('Error sending message', error);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar
        users={users}
        selectedUser={selectedUser}
        onSelectUser={handleSelectUser}
        isMobileOpen={isMobileOpen}
      />
      <ChatArea
        selectedUser={selectedUser}
        messages={messages}
        loadingMessages={loadingMessages}
        onSendMessage={handleSendMessage}
        onBack={() => setIsMobileOpen(true)}
      />
    </div>
  );
};

export default ChatPage;
