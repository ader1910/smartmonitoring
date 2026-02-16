import Dashboard from './components/Dashboard';

function App() {
  // Check for saved theme on initial load
  if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }

  return (
    <div>
      <Dashboard />
    </div>
  );
}

export default App;