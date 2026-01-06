import { createContext, useContext, useState } from "react";

const ChatContext = createContext();

export function ChatProvider({ children }) {
    const [activeUser, setActiveUser] = useState("Sonu Patel");

    function changeActiveUser(user) {

        if(user === activeUser) return;

        setUserStatus((prev) => ({
            ...prev,
            [activeUser]: "offline",
            [user]: "online",
        }));

        setActiveUser(user);
    };

    const users = ["Sonu Patel", "Satyam Kumar", "Nishu Singh", "Rahul Bhatt", "Ajay Choudhary", "Eesha Gupta", "Dr. Garima Chauhan", "Neha Agarwal"];

    const [userStatus, setUserStatus] = useState({
        "Sonu Patel": "online",
        "Satyam Kumar": "offline",
        "Nishu Singh": "online",
        "Rahul Bhatt": "offline",
        "Ajay Choudhary": "offline",
        "Eesha Gupta": "offline",
        "Dr. Garima Chauhan": "offline",
        "Neha Agarwal": "offline"
    });

    const [message, setMessage] = useState({});

    function sendMessage(text) {
        const now = new Date();

        const date = now.toLocaleDateString();
        const time = now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });

        setMessage((prev) => ({
            ...prev,
            [activeUser]: [
                ...(prev[activeUser] || []),
                { 
                    id: Date.now(),
                    text, 
                    sender: "me",
                    date,
                    time,
                },
            ],
        }));
    };

    function deleteMessage(id) {
        setMessage((prev) => ({
            ...prev,
            [activeUser]: (prev[activeUser] || []).filter(
                (msg) => msg.id !== id
            ),
        }));
    };

    function editMessage(id, newText) {
        setMessage((prev) => ({
            ...prev,
            [activeUser]: (prev[activeUser] || []).map((msg) => 
                msg.id === id ? {...msg, text: newText} : msg
            ),
        }));
    };


    return(
        <ChatContext.Provider 
            value={{
                users,
                activeUser,
                changeActiveUser,
                message,
                sendMessage,
                deleteMessage,
                editMessage,
                userStatus,
            }}
        >
            {children}
        </ChatContext.Provider>
    );
}

export function useChat() {
    return useContext(ChatContext);
}