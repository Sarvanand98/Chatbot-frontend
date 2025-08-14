import { gql } from '@apollo/client';

export const GET_USER_CHATS = gql`
  query GetUserChats($userId: uuid!) {
    chats(where: { user_id: { _eq: $userId } }) {
      id
      name
      messages {
        id
        content
        user_id
      }
    }
  }
`;
