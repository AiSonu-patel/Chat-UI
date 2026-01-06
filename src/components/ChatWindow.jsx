import React, {useState } from 'react'
import { useChat } from '../context/ChatContext'
import MessageInput from './MessageInput';
import useTyping from '../hooks/useTyping';

const ChatWindow = () => {

  const {activeUser, message, deleteMessage, editMessage } = useChat();
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  console.log("active user:", activeUser);

  const groupedMessages = (message[activeUser] || []).reduce((groups, msg) => {
    if(!groups[msg.date])
    {
      groups[msg.date] = [];
    }
    groups[msg.date].push(msg);
    return groups;
  }, {});

  const { isTyping, triggerTyping } = useTyping();

  return (
    <div className='flex-1 bg-white p-2 md:p-4 flex flex-col'>
      {/* <h2 className='font-bold flex gap-2 text-xl mb-4'>Chat With {activeUser} <li className='gap-2'></li></h2> */}
      <li className='flex items-center cursor-pointer rounded gap-2 p-2 '>
        <span className='font-bold text-xl'>Chat With {activeUser}</span>
        <span className={`w-2 h-2 flex items-center justify-cente rounded-full bg-green-500`}>
        </span>
      </li>
      <div className='flex-1 space-y-2 overflow-y-auto'>
        {Object.keys(groupedMessages).map((date) => (
          <div key={date}>
            <p className='text-center text-gray-400 my-2'>{date}</p>

            {groupedMessages[date].map((msg) => (
              <div key={msg.id} className={`p-2 mb-1 rounded max-w-xs ${msg.sender === "me" ? "bg-blue-500 text-white ml-auto" : "bg-gray-200"}`}>
                <div className='flex  items-center gap-2'>
                  {editingId === msg.id ? (
                    <>
                      <input 
                        value={editText} 
                        onChange={(e) => setEditText(e.target.value)}
                        className='border px-1 text-xs text-black' 
                      />

                      <button 
                      onClick={() => {
                        editMessage(msg.id, editText);
                        setEditingId(null);
                      }}
                      className='text-green-400 hover:underline font-bold text-xs'
                      >
                        Save
                      </button>
                    </>
                  ) : (
                    <>
                      <span>{msg.text}</span>
                      <button 
                      onClick={() => {
                        setEditingId(msg.id);
                        setEditText(msg.text);
                      }} 
                      className='text-green-400 hover:underline font-bold text-xs'
                      >
                        Edite
                      </button>
                    </>
                  )}
                  <button className='text-red-400 font-bold hover:underline text-xs' onClick={() => deleteMessage(msg.id)}>Delete</button>
                </div>
                <div className='text-xs text-right'>{msg.time}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
      {
        isTyping && (
          <p className="text-sm text-gray-400 mb-2" >
            {activeUser} is typing...
          </p>
        )
      }
      <MessageInput onTyping={triggerTyping} />
    </div>
  )
}

export default ChatWindow
