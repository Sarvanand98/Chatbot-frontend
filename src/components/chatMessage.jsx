import React from 'react';
import { useSubscription, gql } from '@apollo/client';

const MESSAGES_SUB = gql`
  subscription MessagesSub($chat_id: uuid!) {
    messages(where: { chat_id: { _eq: $chat_id } }, order_by: { created_at: asc }) {
      id
      content
      user_id
      user {
        id
        email
        avatar_url
      }
      is_bot
      created_at
    }
  }
`;

function ChatMessages({ chatId, userId }) {
  const { data, loading, error } = useSubscription(MESSAGES_SUB, {
    variables: { chat_id: chatId }
  });

  if (loading) return <p>Loading messages...</p>;
  if (error) return <p>Error loading messages!</p>;
  if (!data.messages.length) return <p>No messages yet.</p>;

  return (
    <ul>
      {data.messages.map(msg => (
        <li key={msg.id}>
          <strong>{msg.user_id === userId ? 'You' : 'Other'}:</strong> {msg.content}
        </li>
      ))}
    </ul>
  );
}

export default ChatMessages;