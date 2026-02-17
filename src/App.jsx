import { useState } from 'react';
import Header from './components/Header.jsx';
import MainBody from './components/MainBody.jsx';
import Footer from './components/Footer.jsx';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="flex flex-col min-h-screen bg-linear-to-br from-indigo-50 via-purple-50 to-pink-50">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <MainBody searchQuery={searchQuery} />
      <Footer />
    </div>
  );
}

export default App;