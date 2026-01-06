import React, { useState } from 'react'
import { useChat } from '../context/ChatContext';

const MessageInput = ({ onTyping }) => {

    const [text, setText] = useState("");
    const { sendMessage } = useChat();

    console.log("message length: ", text.length )

    function handleSend() {
        if(!text.trim()) return;
        sendMessage(text);
        setText("");
    }

    

  return (
    <div className='flex gap-2'>
      <input 
        placeholder='Type a message' 
        value={text} 
        onChange={(e) => {
            setText(e.target.value);
            onTyping();
        }} 
        className='flex-1 border p-2 rounded'
      />
      <button onClick={handleSend} className='bg-blue-600 text-white px-4 rounded'>Send</button>
    </div>
  )
}

export default MessageInput
