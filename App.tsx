import React from 'react';
import ChatInterface from './components/ChatInterface';
import Logo from './components/Logo';

const App: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center w-screen h-screen font-sans p-4">
      <div className="text-center mb-4">
        <Logo className="w-48 h-auto mx-auto" />
        <p className="text-lg font-semibold text-white/90 drop-shadow-lg mt-2 tracking-wider">
          केवल 'गउ मित्र मंडली' के लिए
        </p>
      </div>
      <ChatInterface />
    </main>
  );
};

export default App;