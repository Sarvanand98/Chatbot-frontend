import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useSubscription } from '@apollo/client';
import { gql } from '@apollo/client';
import { useUserData } from '@nhost/react';

const GET_MESSAGES = gql`
  query GetMessages($chat_id: uuid!) {
    messages(where: { chat_id: { _eq: $chat_id } }, order_by: { created_at: asc }) {
      id
      content
      created_at
      is_bot
    }
  }
`;

const SUBSCRIBE_MESSAGES = gql`
  subscription SubscribeMessages($chatId: uuid!) {
    messages(where: { chat_id: { _eq: $chatId } }, order_by: { created_at: asc }) {
      id
      content
      created_at
      is_bot
    }
  }
`;

const INSERT_MESSAGE = gql`
  mutation InsertMessage($chat_id: uuid!, $content: String!) {
    insert_messages_one(object: { chat_id: $chat_id, content: $content, is_bot: false }) {
      id
    }
  }
`;

const SEND_BOT_MESSAGE = gql`
  mutation SendBotMessage($chat_id: uuid!, $user_message: String!) {
    sendBotMessage(chat_id: $chat_id, user_message: $user_message) {
      id
      content
      created_at
      is_bot
    }
  }
`;

const ChatView = () => {
  const { chatId } = useParams();
  const [message, setMessage] = useState('');
  const { data: queryData, loading, refetch } = useQuery(GET_MESSAGES, { variables: { chat_id: chatId } });
  const { data: subData } = useSubscription(SUBSCRIBE_MESSAGES, { variables: { chatId } });
  const [insertMessage] = useMutation(INSERT_MESSAGE);
  const [sendBotMessage, { loading: sending, error }] = useMutation(SEND_BOT_MESSAGE);
  const messagesEndRef = useRef(null);
  const user = useUserData();

  const messages = subData?.messages || queryData?.messages || [];
// useEffect(() => {
//   console.log("Messages from subscription:", messages);
// }, [messages]);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message || !user?.id) return;

    // Save user message
    await insertMessage({
      variables: {
        chat_id: chatId,
        content: message
      }
    });

    // Call Hasura Action to trigger chatbot via n8n
    await sendBotMessage({ variables: { chat_id: chatId, user_message: message } });

    setMessage('');
    if (refetch) refetch();
  };

  if (loading) return <div>Loading messages...</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ flex: 1, overflowY: 'auto' }}>
  {messages.map(msg => (
    <div
      key={msg.id}
      style={{
        display: 'flex',
        justifyContent: msg.is_bot ? 'flex-start' : 'flex-end',
        margin: '8px 0'
      }}
    >
      <div
        style={{
          background: msg.is_bot ? '#e3f2fd' : '#f5f5f5',
          color: msg.is_bot ? '#1976d2' : '#000',
          padding: '10px 16px',
          borderRadius: '16px',
          maxWidth: '60%',
          fontSize: '1rem',
          boxShadow: msg.is_bot ? '0 0 5px #1976d2' : '0 0 2px #ccc',
          border: msg.is_bot ? '1px solid #1976d2' : '1px solid #ccc'
        }}
      >
        <p style={{ margin: 0 }}>{msg.content}</p>
        {msg.is_bot && (
          <span
            style={{
              fontSize: '0.85em',
              color: '#1976d2',
              fontWeight: 'bold',
              display: 'block',
              marginTop: '4px'
            }}
          >🤖 Bot</span>
        )}
      </div>
    </div>
  ))}
  <div ref={messagesEndRef} />
</div>
      <form onSubmit={handleSendMessage} style={{ display: 'flex' }}>
        <input
          type="text"
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="Type your message..."
          style={{ flex: 1 }}
        />
        <button type="submit" disabled={sending}>Send</button>
      </form>
      {sending && <p>Sending...</p>}
      {error && <p>Error: {error.message}</p>}
    </div>
  );
};

export default ChatView;
// import React, { useState, useEffect, useRef } from 'react';
// import { useParams } from 'react-router-dom';
// import { useQuery, useMutation, useSubscription } from '@apollo/client';
// import { gql } from '@apollo/client';
// import { useUserData } from '@nhost/react';

// const GET_MESSAGES = gql`
//   query GetMessages($chat_id: uuid!) {
//     messages(where: { chat_id: { _eq: $chat_id } }, order_by: { created_at: asc }) {
//       id
//       content
//       created_at
//       is_bot
//     }
//   }
// `;

// const SUBSCRIBE_MESSAGES = gql`
//   subscription SubscribeMessages($chatId: uuid!) {
//     messages(where: {chat_id: {_eq: $chatId}}, order_by: {created_at: asc}) {
//       id
//       content
//       created_at
//       is_bot
//     }
//   }
// `;

// const INSERT_MESSAGE = gql`
//   mutation InsertMessage($chat_id: uuid!, $content: String!) {
//     insert_messages_one(object: { chat_id: $chat_id, content: $content, is_bot: false }) {
//       id
//     }
//   }
// `;

// const SEND_BOT_MESSAGE = gql`
//   mutation SendBotMessage($chat_id: uuid!, $user_message: String!) {
//     sendBotMessage(chat_id: $chat_id, user_message: $user_message) {
//       id
//       content
//       created_at
//       is_bot
//     }
//   }
// `;

// const ChatView = () => {
//   const { chatId } = useParams();
//   const [message, setMessage] = useState('');
//   const { data: queryData, loading, refetch } = useQuery(GET_MESSAGES, { variables: { chat_id: chatId } });
//   const { data: subData } = useSubscription(SUBSCRIBE_MESSAGES, { variables: { chatId } });
//   const [insertMessage] = useMutation(INSERT_MESSAGE);
//   const [sendBotMessage, { data, loading: sending, error }] = useMutation(SEND_BOT_MESSAGE);
//   const messagesEndRef = useRef(null);
//   const user = useUserData();

//   const messages = subData?.messages || queryData?.messages || [];

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   }, [messages]);

//   const handleSendMessage = async (e) => {
//     e.preventDefault();
//     if (!message || !user?.id) return;

//     // Save user message
//     await insertMessage({
//       variables: {
//         chat_id: chatId,
//         content: message
//       }
//     });

//     // Call Hasura Action to trigger chatbot via n8n
//     await sendBotMessage({ variables: { chat_id: chatId, user_message: message } });

//     setMessage('');
//     if (refetch) refetch();
//   };

//   if (loading) return <div>Loading messages...</div>;

//   return (
//     <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
//       <div style={{ flex: 1, overflowY: 'auto' }}>
//         {messages.map(msg => (
//           <div key={msg.id} style={{ textAlign: msg.is_bot ? 'left' : 'right' }}>
//             <p>{msg.content}</p>
//           </div>
//         ))}
//         <div ref={messagesEndRef} />
//       </div>
//       <form onSubmit={handleSendMessage} style={{ display: 'flex' }}>
//         <input
//           type="text"
//           value={message}
//           onChange={e => setMessage(e.target.value)}
//           placeholder="Type your message..."
//           style={{ flex: 1 }}
//         />
//         <button type="submit">Send</button>
//       </form>
//       {sending && <p>Sending...</p>}
//       {error && <p>Error: {error.message}</p>}
//       {data && (
//         <div>
//           <p>Bot Response: {data.sendBotMessage.content}</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ChatView;