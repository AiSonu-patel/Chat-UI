import { useState } from "react";
import "./App.css";
import ChatWindow from "./components/ChatWindow";
import UserList from "./components/UserList";

function App() {
  const [showUsers, setShowUsers] = useState(false);

  return (
    <div className="flex h-screen">
      <div
        className={`bg-gray-200 w-64 h-full fixed md:static z-20 border-r transform transition-transform ${showUsers ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
        <UserList onUserSelect={() => setShowUsers(false)} />
      </div>
      <div className="flex-1 flex flex-col">
        <div className="md:hidden p-2 border-b flex items-center gap-2"> 
          <button onClick={() => setShowUsers(true)} className="text-2xl">
            ☰
          </button>
          <span className="font-semibold">Chat</span>
        </div>
        <ChatWindow />
      </div>
    </div>
  );
}

export default App;
