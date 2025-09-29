import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: 'Administrator' | 'Operator' | 'Viewer' | 'Maintenance';
  department: string;
  joinDate: Date;
  lastLogin: Date;
  status: 'active' | 'inactive' | 'suspended';
  avatar: string;
  permissions: string[];
}

const Users = () => {
  // Sample user data
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      firstName: 'Darren',
      lastName: 'Avila',
      email: 'avila.renren@gmail.com',
      phone: '+63 912 345 6789',
      role: 'Administrator',
      department: 'Water Management',
      joinDate: new Date('2023-01-15'),
      lastLogin: new Date('2025-08-25T10:30:00Z'),
      status: 'active',
      avatar: '👨‍💼',
      permissions: ['read', 'write', 'delete', 'admin']
    },
    {
      id: '2',
      firstName: 'Mark Justine',
      lastName: 'Abdullah',
      email: 'markjustine.panget@gmail.com',
      phone: '+63 917 234 5678',
      role: 'Operator',
      department: 'System Operations',
      joinDate: new Date('2023-03-20'),
      lastLogin: new Date('2025-08-25T09:15:00Z'),
      status: 'active',
      avatar: '👩‍🔬',
      permissions: ['read', 'write']
    },
    {
      id: '3',
      firstName: 'Von Cedric',
      lastName: 'Ranola',
      email: 'voncedricranola@gmail.com',
      phone: '+63 905 876 5432',
      role: 'Maintenance',
      department: 'Technical Support',
      joinDate: new Date('2024-01-10'),
      lastLogin: new Date('2025-08-24T16:45:00Z'),
      status: 'active',
      avatar: '🔧',
      permissions: ['read', 'maintenance']
    },
    {
      id: '4',
      firstName: 'Dexter',
      lastName: 'Cabubas',
      email: 'cabubasdexter@gmail.com',
      phone: '+63 926 789 1234',
      role: 'Viewer',
      department: 'Quality Assurance',
      joinDate: new Date('2024-06-05'),
      lastLogin: new Date('2025-08-23T14:20:00Z'),
      status: 'inactive',
      avatar: '👩‍💻',
      permissions: ['read']
    }
    
  ]);

  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<User | null>(null);
  const [showAddUser, setShowAddUser] = useState(false);

  // Initialize new user template
  const newUserTemplate: User = {
    id: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: 'Viewer',
    department: '',
    joinDate: new Date(),
    lastLogin: new Date(),
    status: 'active',
    avatar: '👤',
    permissions: ['read']
  };

  const [newUser, setNewUser] = useState<User>(newUserTemplate);

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setEditedUser({ ...user });
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (editedUser) {
      setUsers(users.map(user => 
        user.id === editedUser.id ? editedUser : user
      ));
      setIsEditing(false);
      setSelectedUser(editedUser);
    }
  };

  const handleCancelEdit = () => {
    setEditedUser(null);
    setIsEditing(false);
  };

  const handleAddUser = () => {
    const userId = Date.now().toString();
    const userToAdd = {
      ...newUser,
      id: userId,
      joinDate: new Date(),
      lastLogin: new Date()
    };
    
    setUsers([...users, userToAdd]);
    setNewUser(newUserTemplate);
    setShowAddUser(false);
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter(user => user.id !== userId));
    if (selectedUser?.id === userId) {
      setSelectedUser(null);
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-400/10 border-green-400/30 text-green-400';
      case 'inactive':
        return 'bg-orange-400/10 border-orange-400/30 text-orange-400';
      case 'suspended':
        return 'bg-red-400/10 border-red-400/30 text-red-400';
      default:
        return 'bg-slate-400/10 border-slate-400/30 text-slate-400';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Administrator':
        return 'text-purple-400 bg-purple-400/10';
      case 'Operator':
        return 'text-blue-400 bg-blue-400/10';
      case 'Maintenance':
        return 'text-orange-400 bg-orange-400/10';
      case 'Viewer':
        return 'text-green-400 bg-green-400/10';
      default:
        return 'text-slate-400 bg-slate-400/10';
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Manila',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 via-blue-600 to-blue-400 text-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-800 to-slate-700 border-b border-slate-700 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent mb-2">
              User Management
            </h1>
            <p className="text-slate-400">Manage user accounts and permissions</p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowAddUser(true)}
              className="flex items-center gap-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg transition-colors duration-200"
            >
              <span>➕</span>
              <span className="text-sm font-medium">Add User</span>
            </button>
            <div className="text-right">
              <div className="text-lg font-semibold text-white">{users.length}</div>
              <div className="text-xs text-slate-400">Total Users</div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Bar - Updated with React Router Links */}
      <nav className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-600 px-8 py-4">
        <div className="flex items-center justify-center">
          {/* Navigation Items - Centered */}
          <div className="flex items-center space-x-6">
            <Link to="/dashboard" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50 hover:text-white transition-all duration-300">
              <span>🏠</span>
              <span className="text-sm font-medium">Dashboard</span>
            </Link>
            <Link to="/alerts" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50 hover:text-white transition-all duration-300">
              <span>🚨</span>
              <span className="text-sm font-medium">Alerts</span>
            </Link>
            <Link to="/report" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50 hover:text-white transition-all duration-300">
              <span>📊</span>
              <span className="text-sm font-medium">Reports</span>
            </Link>
            <Link to="/users" className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-blue-400/10 border border-blue-400/30 text-blue-400 hover:bg-blue-400/20 transition-all duration-300">
              <span>👥</span>
              <span className="text-sm font-medium">Users</span>
            </Link>
            <Link to="/activity-logs" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50 hover:text-white transition-all duration-300">
              <span>📋</span>
              <span className="text-sm font-medium">Activity Logs</span>
            </Link>
            <a href="#settings" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50 hover:text-white transition-all duration-300">
              <span>⚙️</span>
              <span className="text-sm font-medium">Settings</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Back Button */}
      <div className="px-8 py-4">
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 border border-slate-600 rounded-lg transition-colors duration-200 group"
        >
          <svg 
            className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="text-slate-400 group-hover:text-white transition-colors text-sm">Back</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-8 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* User List */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-slate-600">
                <h2 className="text-xl font-semibold text-white mb-1">User List</h2>
                <p className="text-sm text-slate-400">Select a user to view details</p>
              </div>
              
              <div className="max-h-[600px] overflow-y-auto">
                {users.map((user) => (
                  <div 
                    key={user.id}
                    onClick={() => setSelectedUser(user)}
                    className={`p-4 border-b border-slate-600/50 cursor-pointer transition-colors duration-200 hover:bg-slate-600/20 ${
                      selectedUser?.id === user.id ? 'bg-cyan-400/10 border-l-4 border-l-cyan-400' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center text-xl">
                        {user.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-white truncate">
                          {user.firstName} {user.lastName}
                        </div>
                        <div className="text-sm text-slate-400 truncate">{user.email}</div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`px-2 py-1 rounded-full text-xs ${getRoleColor(user.role)}`}>
                            {user.role}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs ${getStatusStyle(user.status)}`}>
                            {user.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* User Profile Details */}
          <div className="lg:col-span-2">
            {selectedUser ? (
              <div className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-slate-600">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-white">User Profile</h2>
                    <div className="flex items-center gap-2">
                      {!isEditing ? (
                        <button
                          onClick={() => handleEditUser(selectedUser)}
                          className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors duration-200"
                        >
                          <span>✏️</span>
                          <span className="text-sm font-medium">Edit</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={handleSaveEdit}
                            className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg transition-colors duration-200"
                          >
                            <span>💾</span>
                            <span className="text-sm font-medium">Save</span>
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="flex items-center gap-2 px-4 py-2 bg-slate-600 hover:bg-slate-500 rounded-lg transition-colors duration-200"
                          >
                            <span>❌</span>
                            <span className="text-sm font-medium">Cancel</span>
                          </button>
                        </div>
                      )}
                      <button
                        onClick={() => handleDeleteUser(selectedUser.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg transition-colors duration-200"
                      >
                        <span>🗑️</span>
                        <span className="text-sm font-medium">Delete</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  {/* Profile Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center text-3xl">
                      {isEditing ? editedUser?.avatar : selectedUser.avatar}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">
                        {isEditing ? `${editedUser?.firstName} ${editedUser?.lastName}` : `${selectedUser.firstName} ${selectedUser.lastName}`}
                      </h3>
                      <p className="text-slate-400">
                        {isEditing ? editedUser?.email : selectedUser.email}
                      </p>
                    </div>
                  </div>

                  {/* Editable Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* First Name */}
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">First Name</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editedUser?.firstName || ''}
                          onChange={(e) => setEditedUser(prev => prev ? {...prev, firstName: e.target.value} : null)}
                          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                        />
                      ) : (
                        <div className="text-white bg-slate-700/50 px-3 py-2 rounded-lg">{selectedUser.firstName}</div>
                      )}
                    </div>

                    {/* Last Name */}
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">Last Name</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editedUser?.lastName || ''}
                          onChange={(e) => setEditedUser(prev => prev ? {...prev, lastName: e.target.value} : null)}
                          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                        />
                      ) : (
                        <div className="text-white bg-slate-700/50 px-3 py-2 rounded-lg">{selectedUser.lastName}</div>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                      {isEditing ? (
                        <input
                          type="email"
                          value={editedUser?.email || ''}
                          onChange={(e) => setEditedUser(prev => prev ? {...prev, email: e.target.value} : null)}
                          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                        />
                      ) : (
                        <div className="text-white bg-slate-700/50 px-3 py-2 rounded-lg">{selectedUser.email}</div>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">Phone</label>
                      {isEditing ? (
                        <input
                          type="tel"
                          value={editedUser?.phone || ''}
                          onChange={(e) => setEditedUser(prev => prev ? {...prev, phone: e.target.value} : null)}
                          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                        />
                      ) : (
                        <div className="text-white bg-slate-700/50 px-3 py-2 rounded-lg">{selectedUser.phone}</div>
                      )}
                    </div>

                    {/* Role */}
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">Role</label>
                      {isEditing ? (
                        <select
                          value={editedUser?.role || ''}
                          onChange={(e) => setEditedUser(prev => prev ? {...prev, role: e.target.value as User['role']} : null)}
                          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                        >
                          <option value="Administrator">Administrator</option>
                          <option value="Operator">Operator</option>
                          <option value="Maintenance">Maintenance</option>
                          <option value="Viewer">Viewer</option>
                        </select>
                      ) : (
                        <div className={`inline-block px-3 py-2 rounded-lg ${getRoleColor(selectedUser.role)}`}>
                          {selectedUser.role}
                        </div>
                      )}
                    </div>

                    {/* Department */}
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">Department</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editedUser?.department || ''}
                          onChange={(e) => setEditedUser(prev => prev ? {...prev, department: e.target.value} : null)}
                          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                        />
                      ) : (
                        <div className="text-white bg-slate-700/50 px-3 py-2 rounded-lg">{selectedUser.department}</div>
                      )}
                    </div>

                    {/* Status */}
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">Status</label>
                      {isEditing ? (
                        <select
                          value={editedUser?.status || ''}
                          onChange={(e) => setEditedUser(prev => prev ? {...prev, status: e.target.value as User['status']} : null)}
                          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                        >
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                          <option value="suspended">Suspended</option>
                        </select>
                      ) : (
                        <div className={`inline-block px-3 py-2 rounded-lg ${getStatusStyle(selectedUser.status)}`}>
                          {selectedUser.status}
                        </div>
                      )}
                    </div>

                    {/* Join Date */}
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">Join Date</label>
                      <div className="text-white bg-slate-700/50 px-3 py-2 rounded-lg">{formatDate(selectedUser.joinDate)}</div>
                    </div>
                  </div>

                  {/* Permissions */}
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Permissions</label>
                    <div className="flex flex-wrap gap-2">
                      {selectedUser.permissions.map((permission) => (
                        <span key={permission} className="px-3 py-1 bg-slate-700 text-slate-300 rounded-lg text-sm">
                          {permission}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-2xl p-12 text-center">
                <div className="text-6xl mb-4">👤</div>
                <h3 className="text-xl font-semibold text-white mb-2">Select a User</h3>
                <p className="text-slate-400">Choose a user from the list to view and edit their profile</p>
              </div>
            )}
          </div>
        </div>

        {/* Add User Modal */}
        {showAddUser && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">Add New User</h3>
                <button
                  onClick={() => setShowAddUser(false)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  ❌
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">First Name</label>
                  <input
                    type="text"
                    value={newUser.firstName}
                    onChange={(e) => setNewUser(prev => ({...prev, firstName: e.target.value}))}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                    placeholder="Enter first name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Last Name</label>
                  <input
                    type="text"
                    value={newUser.lastName}
                    onChange={(e) => setNewUser(prev => ({...prev, lastName: e.target.value}))}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                    placeholder="Enter last name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                  <input
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser(prev => ({...prev, email: e.target.value}))}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                    placeholder="Enter email address"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={newUser.phone}
                    onChange={(e) => setNewUser(prev => ({...prev, phone: e.target.value}))}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                    placeholder="Enter phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Role</label>
                  <select
                    value={newUser.role}
                    onChange={(e) => setNewUser(prev => ({...prev, role: e.target.value as User['role']}))}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option value="Viewer">Viewer</option>
                    <option value="Operator">Operator</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Administrator">Administrator</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Department</label>
                  <input
                    type="text"
                    value={newUser.department}
                    onChange={(e) => setNewUser(prev => ({...prev, department: e.target.value}))}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                    placeholder="Enter department"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-4 mt-6">
                <button
                  onClick={() => setShowAddUser(false)}
                  className="px-6 py-2 bg-slate-600 hover:bg-slate-500 text-white rounded-lg transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddUser}
                  disabled={!newUser.firstName || !newUser.lastName || !newUser.email}
                  className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 disabled:bg-slate-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors duration-200"
                >
                  Add User
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Users;