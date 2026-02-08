import React from 'react';
import BoardComponent from './components/Board/Board';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Kanban Board</h1>
      </header>
      <main className="app-main">
        <BoardComponent />
      </main>
    </div>
  );
};

export default App;
