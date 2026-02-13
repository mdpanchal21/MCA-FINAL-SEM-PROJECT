import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AllTransaction from './pages/Transactions';

function App() {
  const location = useLocation();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const isLoggedIn = !!localStorage.getItem("auth-token");

  // Only show sidebar on Dashboard and Transactions pages if logged in
  const showSidebar = isLoggedIn && (location.pathname === '/dashboard' || location.pathname === '/transactions');

  return (
    <div className="min-h-screen flex flex-col bg-purple-light text-purple-text font-sans selection:bg-purple-secondary selection:text-purple-sub">
      <Navbar onToggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} isLoggedIn={isLoggedIn} />
      <div className="flex-1 flex w-full max-w-[1440px] mx-auto relative">
        {showSidebar && (
          <Sidebar
            isCollapsed={isSidebarCollapsed}
            setIsCollapsed={setIsSidebarCollapsed}
          />
        )}
        <main
          className={`flex-1 flex flex-col items-center pt-24 w-full transition-all duration-300 ${showSidebar
            ? isSidebarCollapsed ? 'lg:pl-32' : 'lg:pl-72'
            : ''
            }`}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path='/dashboard' element={<Dashboard />} />
            <Route path='/transactions' element={<AllTransaction />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App;
