import React, { useState } from 'react';
import { useMutation, gql } from '@apollo/client';

const SEND_MESSAGE = gql`
  mutation SendMessage($chat_id: uuid!, $content: String!) {
    insert_messages_one(object: {
      chat_id: $chat_id,
      content: $content
    }) {
      id
      content
    }
  }
`;

function SendMessages({ chat_id, onBotReply }) {
  const [content, setContent] = useState('');
  const [sendMessage] = useMutation(SEND_MESSAGE);

  // Function to send user message to n8n and get bot reply
  const getBotReply = async (message) => {
    const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_message: message })
      });
      const data = await response.json();
      return data.reply;
    } catch (error) {
      return "Bot error!";
    }
  };

  const handleSend = async () => {
    if (!content) return;
    await sendMessage({ variables: { chat_id, content } });
    setContent('');

    // Get bot reply from n8n
    const botReply = await getBotReply(content);

    // Call parent callback to show bot reply in chat
    if (onBotReply) onBotReply(botReply);
  };

  return (
    <div className="w-full bg-white p-4 rounded-b-lg shadow flex items-center">
      <input
        type="text"
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="Type your message..."
        className="flex-1 px-4 py-2 border-2 border-blue-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-gray-50 text-gray-700"
      />
      <button
        onClick={handleSend}
        className="bg-blue-500 text-white px-6 py-2 rounded-r-lg hover:bg-blue-600 transition font-semibold"
      >
        Send
      </button>
    </div>
  );
}

export default SendMessages;

// import React, { useState } from 'react';
// import { useMutation, gql } from '@apollo/client';

// const SEND_MESSAGE = gql`
//   mutation SendMessage($chat_id: uuid!, $content: String!) {
//     insert_messages_one(object: {
//       chat_id: $chat_id,
//       content: $content
//     }) {
//       id
//       content
//     }
//   }
// `;

// function SendMessage({ chat_id }) {
//   const [content, setContent] = useState('');
//   const [sendMessage] = useMutation(SEND_MESSAGE);

//   const handleSend = async () => {
//     if (!content) return;
//     await sendMessage({ variables: { chat_id, content } });
//     setContent('');
//   };

//   return (
//     <div>
//       <input
//         type="text"
//         value={content}
//         onChange={e => setContent(e.target.value)}
//         placeholder="Type your message..."
//       />
//       <button onClick={handleSend}>Send</button>
//     </div>
//   );
// }

// export default SendMessage;