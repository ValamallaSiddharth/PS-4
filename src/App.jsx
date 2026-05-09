import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';

function App() {
  const [activeItem, setActiveItem] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const sidebarWidth = collapsed ? 72 : 240;

  return (
    <div className="min-h-screen" style={{ background: '#0a0f1e' }}>
      {/* Sidebar */}
      <Sidebar
        activeItem={activeItem}
        onItemClick={setActiveItem}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(c => !c)}
      />

      {/* Main Area */}
      <div
        className="transition-all duration-300 ease-in-out"
        style={{ marginLeft: `${sidebarWidth}px` }}
      >
        {/* Navbar */}
        <Navbar
          darkMode={darkMode}
          onToggleDark={() => setDarkMode(d => !d)}
        />

        {/* Page Content */}
        <main
          className="min-h-screen p-6"
          style={{
            paddingTop: '80px',
            '--sidebar-width': `${sidebarWidth}px`,
          }}
        >
          <Dashboard />
        </main>
      </div>
    </div>
  );
}

export default App;
