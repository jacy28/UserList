import React from 'react';
import UserList from './components/UserList';

function App() {
  return (
    <div className="bg-gradient-to-r from-purple-900 to-indigo-800 min-h-screen flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold text-white mb-8">User List</h1>
      <UserList />
    </div>
  );
}

export default App;
