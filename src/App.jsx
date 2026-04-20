import { Suspense } from 'react';
import UserList from './components/UserList';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>User Card Gallery</h1>
        <p>Day 5 Assignment</p>
      </header>

      <main>
        <Suspense fallback={<div className="loading">Loading Users...</div>}>
          <UserList />
        </Suspense>
      </main>
    </div>
  );
}

export default App;
