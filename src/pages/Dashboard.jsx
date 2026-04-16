import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate, Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, LayoutDashboard, LogOut } from 'lucide-react';

const Dashboard = () => {
  const { user, logout, loading } = useContext(AuthContext);
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (loading) return <div className="p-8 text-center">Loading...</div>;
  if (!user) return <Navigate to="/login" />;

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  const isActive = (path) => {
    return location.pathname.includes(path) ? "bg-blue-600 text-white shadow-md shadow-blue-900/20" : "hover:bg-gray-700/50 text-gray-300";
  };

  const navItemClass = "flex items-center gap-3 p-3 rounded-xl transition-all duration-200 font-medium";

  return (
    <div className="flex-1 flex overflow-hidden bg-gray-100 min-h-[calc(100vh-64px)] relative">
      
      {/* Mobile Sidebar Toggle Button */}
      <button 
        onClick={toggleSidebar}
        className="md:hidden fixed bottom-6 right-6 z-[60] bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:bg-blue-700 active:scale-90 transition-all"
        aria-label="Toggle Dashboard Menu"
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Backdrop Overlay (Mobile only) */}
      {isSidebarOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[50] transition-opacity duration-300"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar - Desktop (Static) and Mobile (Drawer) */}
      <aside className={`
        fixed inset-y-0 left-0 z-[55] w-72 bg-gray-900 text-white flex flex-col shadow-2xl transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0 md:z-auto md:shadow-none
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 text-xl font-bold bg-gray-900/50 border-b border-gray-800 flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <LayoutDashboard size={20} className="text-white" />
          </div>
          <span className="text-white truncate">
            <span className="text-blue-400 font-extrabold">{user.role}</span> Portal
          </span>
        </div>

        <nav className="flex-grow p-4 space-y-2 overflow-y-auto scrollbar-hide">
          <Link 
            to="/dashboard" 
            onClick={closeSidebar}
            className={`${navItemClass} ${location.pathname === '/dashboard' ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-gray-700/50 text-gray-300'}`}
          >
            📊 Overview
          </Link>
          
          {user.role === 'Admin' && (
            <>
              <div className="pt-6 pb-2 px-3 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Management</div>
              <Link to="/dashboard/carousel" onClick={closeSidebar} className={`${navItemClass} ${isActive('/carousel')}`}>🖼️ Carousel</Link>
              <Link to="/dashboard/courses" onClick={closeSidebar} className={`${navItemClass} ${isActive('/courses')}`}>📚 Courses</Link>
              <Link to="/dashboard/students" onClick={closeSidebar} className={`${navItemClass} ${isActive('/students')}`}>👨‍🎓 Students</Link>
              
              <div className="pt-6 pb-2 px-3 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Exams</div>
              <Link to="/dashboard/assessments" onClick={closeSidebar} className={`${navItemClass} ${isActive('/assessments')}`}>📝 Assessments</Link>
              <Link to="/dashboard/performance" onClick={closeSidebar} className={`${navItemClass} ${isActive('/performance')}`}>🏆 Analytics</Link>
              <Link to="/dashboard/results" onClick={closeSidebar} className={`${navItemClass} ${isActive('/results')}`}>📋 Results</Link>
              
              <div className="pt-6 pb-2 px-3 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Help Desk</div>
              <Link to="/dashboard/queries" onClick={closeSidebar} className={`${navItemClass} ${isActive('/queries')}`}>💬 Queries</Link>
            </>
          )}

          {user.role === 'Student' && (
            <>
              <div className="pt-6 pb-2 px-3 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Exams</div>
              <Link to="/dashboard/available-assessments" onClick={closeSidebar} className={`${navItemClass} ${isActive('/available-assessments')}`}>📝 Take Test</Link>
              <Link to="/dashboard/my-results" onClick={closeSidebar} className={`${navItemClass} ${isActive('/my-results')}`}>📊 AI Feedback</Link>
              
              <div className="pt-6 pb-2 px-3 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Learning</div>
              <Link to="/dashboard/my-courses" onClick={closeSidebar} className={`${navItemClass} ${isActive('/my-courses')}`}>📚 Materials</Link>
              
              <div className="pt-6 pb-2 px-3 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Support</div>
              <Link to="/dashboard/my-queries" onClick={closeSidebar} className={`${navItemClass} ${isActive('/my-queries')}`}>💬 Help Hub</Link>
            </>
          )}
        </nav>

        <div className="p-4 border-t border-gray-800 bg-gray-900/50">
          <button 
            onClick={() => { logout(); closeSidebar(); }} 
            className="w-full bg-red-600/10 text-red-500 p-3 rounded-xl hover:bg-red-600 hover:text-white transition-all duration-300 font-bold flex items-center justify-center gap-2 group"
          >
            <LogOut size={18} className="group-hover:translate-x-1 transition-transform" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto w-full bg-gray-100 scroll-smooth">
        {location.pathname === '/dashboard' ? (
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-200/50 max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-700">
             <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <LayoutDashboard size={32} />
             </div>
             <h1 className="text-4xl font-extrabold mb-4 text-gray-900 tracking-tight">Welcome, {user.name}</h1>
             <p className="text-gray-500 text-xl font-medium leading-relaxed">
                Your dashboard is ready. Select an option from the sidebar to manage your activities.
             </p>
          </div>
        ) : (
          <div className="animate-in fade-in duration-500">
            <Outlet />
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
