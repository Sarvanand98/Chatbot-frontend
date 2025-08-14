import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { gql } from '@apollo/client';
import ChatList from './ChatList';
import ChatView from './ChatView';
import { useSignOut, useUserData } from '@nhost/react';

const GET_USER_CHATS = gql`
  query GetUserChats($userId: uuid!) {
    chats(where: { user_id: { _eq: $userId } }, order_by: {created_at: desc}) {
      id
      name
      created_at
      user_id
    }
  }
`;

const CREATE_CHAT = gql`
  mutation CreateChat($name: String!) {
    insert_chats_one(object: { name: $name }) {
      id
      name
      user_id
    }
  }
`;

const ChatDashboard = () => {
  const nhostUser = useUserData();
  const userId = nhostUser?.id || nhostUser?.user?.id || '';
  const { data, loading, refetch } = useQuery(GET_USER_CHATS, {
    variables: { userId },
    skip: !userId,
  });
  const [createChat] = useMutation(CREATE_CHAT);
  const { signOut } = useSignOut();
  const [newChatName, setNewChatName] = useState('');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleCreateChat = async () => {
    if (!newChatName || !userId) return;
    try {
      const result = await createChat({ variables: { name: newChatName} });
      setNewChatName('');
      refetch();
      const newChatId = result?.data?.insert_chats_one?.id;
      if (newChatId) {
        navigate(`/chats/${newChatId}`);
      }
    } catch (err) {
      alert("Error creating chat: " + err.message);
      console.error(err);
    }
  };

  if (loading) return <div className="flex items-center justify-center h-screen">Loading chats...</div>;

  // Filter chats by search
  const filteredChats = (data?.chats || []).filter(chat =>
    chat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="w-80 bg-white border-r flex flex-col p-6">
        <h3 className="text-xl font-bold mb-4">Chats</h3>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search chats..."
          className="mb-4 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <div className="flex mb-4 gap-2">
          <input
            value={newChatName}
            onChange={e => setNewChatName(e.target.value)}
            placeholder="New chat name"
            className="flex-1 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleCreateChat}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Create Chat
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          <ChatList chats={filteredChats} />
        </div>
        <button
          onClick={signOut}
          className="mt-4 bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition"
        >
          Sign Out
        </button>
      </div>
      <div className="flex-1 p-8 overflow-y-auto">
        <Routes>
          <Route path="/" element={<div className="text-gray-500 text-center mt-20">Select a chat</div>} />
          <Route path=":chatId" element={<ChatView />} />
        </Routes>
      </div>
    </div>
  );
};

export default ChatDashboard;

// import React, { useState } from 'react';
// import { Routes, Route, Link, useNavigate } from 'react-router-dom';
// import { useQuery, useMutation } from '@apollo/client';
// import { gql } from '@apollo/client';
// import ChatList from './ChatList';
// import ChatView from './ChatView';
// import { useSignOut, useUserData } from '@nhost/react';

// const GET_CHATS = gql`
//   query GetChats {
//     chats(order_by: {created_at: desc}) {
//       id
//       name
//       created_at
//     }
//   }
// `;

// const CREATE_CHAT = gql`
//   mutation CreateChat($name: String!) {
//     insert_chats_one(object: { name: $name }) {
//       id
//       name
//       user_id
//     }
//   }
// `;

// const ChatDashboard = () => {
//   const { data, loading, refetch } = useQuery(GET_CHATS);
//   const [createChat] = useMutation(CREATE_CHAT);
//   const { signOut } = useSignOut();
//   const [newChatName, setNewChatName] = useState('');
//   const [search, setSearch] = useState('');
//   const nhostUser = useUserData();
//   const userId = nhostUser?.id || nhostUser?.user?.id || '';
//   const navigate = useNavigate();

//   console.log("typeof", typeof userId, userId);
//   console.log("Creating chat with:", { name: newChatName, user_id: userId });

//   const handleCreateChat = async () => {
//     if (!newChatName) return;
//     try {
//       const result = await createChat({ variables: { name: newChatName } });
//       setNewChatName('');
//       refetch();
//       const newChatId = result?.data?.insert_chats_one?.id;
//       if (newChatId) {
//         navigate(`/chats/${newChatId}`);
//       }
//     } catch (err) {
//       alert("Error creating chat: " + err.message);
//       console.error(err);
//     }
//   };

//   if (loading) return <div className="flex items-center justify-center h-screen">Loading chats...</div>;

//   // Filter chats by search
//   const filteredChats = (data?.chats || []).filter(chat =>
//     chat.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="flex h-screen bg-gray-50">
//       <div className="w-80 bg-white border-r flex flex-col p-6">
//         <h3 className="text-xl font-bold mb-4">Chats</h3>
//         <input
//           type="text"
//           value={search}
//           onChange={e => setSearch(e.target.value)}
//           placeholder="Search chats..."
//           className="mb-4 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
//         />
//         <div className="flex mb-4 gap-2">
//           <input
//             value={newChatName}
//             onChange={e => setNewChatName(e.target.value)}
//             placeholder="New chat name"
//             className="flex-1 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
//           />
//           <button
//             onClick={handleCreateChat}
//             className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
//           >
//             Create Chat
//           </button>
//         </div>
//         <div className="flex-1 overflow-y-auto">
//           <ChatList chats={filteredChats} />
//         </div>
//         <button
//           onClick={signOut}
//           className="mt-4 bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition"
//         >
//           Sign Out
//         </button>
//       </div>
//       <div className="flex-1 p-8 overflow-y-auto">
//         <Routes>
//           <Route path="/" element={<div className="text-gray-500 text-center mt-20">Select a chat</div>} />
//           <Route path=":chatId" element={<ChatView />} />
//         </Routes>
//       </div>
//     </div>
//   );
// };

// export default ChatDashboard;