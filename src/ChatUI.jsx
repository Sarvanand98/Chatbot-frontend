import React, { useState } from 'react';
import ChatList from './components/ChatList';
import ChatMessages from './components/chatMessage';
import SendMessage from './components/sendMessages';

function ChatUI({ userId }) {
  const [selectedChat, setSelectedChat] = useState(null);

  return (
    <div>
      <ChatList onSelect={setSelectedChat} userId={userId} />
      {selectedChat && (
        <>
          <ChatMessages chatId={selectedChat.id} userId={userId} />
          <SendMessage chatId={selectedChat.id} />
        </>
      )}
    </div>
  );
}

export default ChatUI;