import { useState, useEffect } from 'react';
import { Wifi, WifiOff, Sun, Moon } from 'lucide-react';

const Header = ({ status }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isDarkMode, setIsDarkMode] = useState(document.documentElement.classList.contains('dark'));

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleTheme = () => {
    const newIsDarkMode = !isDarkMode;
    setIsDarkMode(newIsDarkMode);
    if (newIsDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const isOnline = status === 'Online';

  return (
    <header className="bg-white dark:bg-dark-bg-secondary shadow-md p-4 flex justify-between items-center rounded-lg mb-6">
      <h1 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-dark-text">
        Smart Waste Management
      </h1>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 text-sm">
          {isOnline ? (
            <Wifi className="text-green-500" size={20} />
          ) : (
            <WifiOff className="text-red-500" size={20} />
          )}
          <span className={`font-semibold ${isOnline ? 'text-green-500' : 'text-red-500'}`}>
            {status}
          </span>
        </div>
        <span className="text-sm text-gray-500 dark:text-dark-text-secondary hidden md:block">
          {currentTime.toLocaleTimeString('id-ID')}
        </span>
        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );
};

export default Header;