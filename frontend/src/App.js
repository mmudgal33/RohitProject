import React from 'react'
import './App.css';
import { AppRouter } from './Router/AppRouter';
import {rohitStore} from './store/store'
import { Provider } from 'react-redux';

function App() {
  return (
    <React.StrictMode>
      <Provider store={rohitStore}>
        <AppRouter />
      </Provider>
    </React.StrictMode>
  );
}

export default App;




