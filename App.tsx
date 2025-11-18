
import React from 'react';
import Dashboard from './components/Dashboard';

function App() {
  // Set dark mode by default for better aesthetics
  React.useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen bg-day-sky dark:bg-night-sky text-day-text dark:text-night-text transition-colors duration-300">
      <Dashboard />
    </div>
  );
}

export default App;
