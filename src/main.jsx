import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { NhostProvider } from '@nhost/react';
import { ApolloProvider } from '@apollo/client';
import nhost from './nhost';
import client from './apolloClient';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <NhostProvider nhost={nhost}>
      <ApolloProvider client={client}>
        <App />
      </ApolloProvider>
    </NhostProvider>
  </React.StrictMode>
);