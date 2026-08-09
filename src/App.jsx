import React, { useState, useEffect } from 'react';
import AuthScreen from './components/AuthScreen';
import MainMenu from './components/MainMenu';
import GalleryScreen from './components/GalleryScreen';
import HowToPlayScreen from './components/HowToPlayScreen';
import GameBoard from './components/GameBoard';
import { getCurrentUser, logoutUser } from './utils/localAuth';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('menu'); // 'menu' | 'gallery' | 'rules' | 'play'
  const [selectedPantheon, setSelectedPantheon] = useState('Greek');

  useEffect(() => {
    const user = getCurrentUser();
    if (user) setCurrentUser(user);
  }, []);

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    setCurrentView('menu');
  };

  if (!currentUser) {
    return <AuthScreen onLoginSuccess={(username) => setCurrentUser(username)} />;
  }

  return (
    <>
      {currentView === 'menu' && (
        <MainMenu 
          username={currentUser} 
          onNavigate={(view) => setCurrentView(view)} 
          onLogout={handleLogout} 
        />
      )}

      {currentView === 'gallery' && (
        <GalleryScreen 
          username={currentUser} 
          onBackToMenu={() => setCurrentView('menu')} 
        />
      )}

      {currentView === 'rules' && (
        <HowToPlayScreen 
          onBackToMenu={() => setCurrentView('menu')} 
        />
      )}

      {currentView === 'play' && (
        <GameBoard 
          playerPantheon={selectedPantheon} 
          onExitGame={() => setCurrentView('menu')} 
        />
      )}
    </>
  );
}