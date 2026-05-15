import { Link, useLocation } from 'react-router-dom';
import { GraduationCap, Moon, Sun } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const navLinkClass = (path) => 
    `px-4 py-2 rounded-full transition-colors ${
      location.pathname === path 
        ? 'bg-primary text-white font-medium' 
        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white'
    }`;

  return (
    <nav className="bg-surface border-b border-gray-200 sticky top-0 z-50 shadow-sm backdrop-blur-md bg-opacity-90">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="font-serif text-2xl text-primary font-bold tracking-tight">ScoreIQ</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/" className={navLinkClass('/')}>
              Predict
            </Link>
            <Link to="/dashboard" className={navLinkClass('/dashboard')}>
              Model Dashboard
            </Link>
            <button 
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
