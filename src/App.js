// 1. Racine : Provider connecte tout à Redux (comme ton schéma flux)
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './app/store';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';

function App() {
  return (
    <Provider store={store}>  {/* 2. Store global dispo partout */}
      <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px' }}>
        <h1>Ma ToDo App Redux</h1>
        <AddTask />
        <ListTask />
      </div>
    </Provider>
  );
}

export default App;
