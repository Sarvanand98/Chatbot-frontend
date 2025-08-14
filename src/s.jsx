// import { useSubscription, gql } from '@apollo/client'

// const MESSAGES_SUB = gql`
//   subscription MessagesSub($chat_id: uuid!) {
//     messages(where: {chat_id: {_eq: $chat_id}}, order_by: {created_at: asc}) {
//       id
//       content
//       user {
//         id
//         email
//         avatar_url
//       }
//       is_bot
//       created_at
//     }
//   }
// `

// // Use this to render live messages for a chat