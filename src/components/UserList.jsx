import React from 'react'
import { useChat } from '../context/ChatContext'

const UserList = ({ onUserSelect }) => {

  const {users, activeUser, changeActiveUser, userStatus } = useChat();

  return (
    <div className='w-64 bg-gray-200 p-4'>
      <h2 className='font-bold mb-2'>Users</h2>
      {users.map((user) => (
        <li 
          key={user} 
          onClick={() => {
            changeActiveUser(user);
            onUserSelect?.();
          }} 
          className={`flex items-center gap-2 p-2 cursor-pointer rounded ${activeUser === user ? "bg-gray-400" : "hover:bg-gray-300"}`}
        >
          <span className={`w-2 h-2 rounded-full ${userStatus[user] === "online" ? "bg-green-500" : "bg-gray-400"}`}>
          </span>
          
          <span>{user}</span>
        </li>
      ))}
    </div>
  )
}

export default UserList
