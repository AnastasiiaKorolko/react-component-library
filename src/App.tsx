import React, { useState } from 'react';
import { Input } from './components/Input/Input';
import { Toast } from './components/Toast/Toast';
import type { MenuItem } from './components/SidebarMenu/SidebarMenu';
import { SidebarMenu } from './components/SidebarMenu/SidebarMenu';
import './App.css';

function App() {
  const [inputValue, setInputValue] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems: MenuItem[] = [
    { label: 'Home' },
    { label: 'About', children: [{ label: 'Team' }, { label: 'Contact' }] },
    { label: 'Services' }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h1>UI Component Library Demo</h1>

      <h2>Input</h2>
      <Input value={inputValue} onChange={setInputValue} clearable placeholder="Type something..." />

      <h2>Toast</h2>
      <button className="btn btn-toast" onClick={() => setShowToast(true)}>
        Show Toast
      </button>
      {showToast && (
        <Toast
          message="Hello, this is a toast!"
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}

      <h2>Sidebar Menu</h2>
      <button className="btn btn-sidebar" onClick={() => setSidebarOpen(true)}>
        Open Sidebar
      </button>
      <SidebarMenu
        isOpen={sidebarOpen}
        items={menuItems}
        onClose={() => setSidebarOpen(false)}
      />
    </div>
  );
}

export default App;


