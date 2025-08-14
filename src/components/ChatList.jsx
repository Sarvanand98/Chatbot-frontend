import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const ChatList = ({ chats }) => {
  const location = useLocation();
  const activeChatId = location.pathname.split('/').pop();

  return (
    <ul className="space-y-2">
      {chats.map(chat => (
        <li key={chat.id}>
          <Link
            to={`/chats/${chat.id}`}
            className={`block px-4 py-2 rounded-lg transition 
              ${activeChatId === chat.id 
                ? 'bg-blue-100 text-blue-700 font-semibold border border-blue-400' 
                : 'bg-gray-100 hover:bg-blue-50 text-gray-700'}`}
          >
            {chat.name}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default ChatList;