import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Registration from './components/Registration';
import Survey from './components/Survey';
import MainApp from './components/MainApp';
import './App.css';

function App() {
  const [currentScreen, setCurrentScreen] = useState('registration');
  const [userData, setUserData] = useState(null);
  const [direction, setDirection] = useState('forward');

  // Проверяем сохраненные данные при загрузке
  useEffect(() => {
    const userEmail = localStorage.getItem('userEmail');
    const userSurvey = localStorage.getItem('userSurvey');

    if (userEmail && userSurvey) {
      setUserData({
        email: userEmail,
        survey: JSON.parse(userSurvey)
      });
      setCurrentScreen('main');
    } else if (userEmail) {
      setUserData({ email: userEmail });
      setCurrentScreen('survey');
    }
  }, []);

  // Обработчик успешной регистрации
  const handleRegistrationComplete = (email) => {
    localStorage.setItem('userEmail', email);
    setUserData({ email });
    setDirection('forward');
    setCurrentScreen('survey');
  };

  // Обработчик завершения опроса
  const handleSurveyComplete = (surveyData) => {
    localStorage.setItem('userSurvey', JSON.stringify(surveyData));
    setUserData(prev => ({ ...prev, survey: surveyData }));
    setDirection('forward');
    setCurrentScreen('main');
  };

  // Обработчик возврата назад
  const handleGoBack = () => {
    setDirection('backward');
    if (currentScreen === 'survey') {
      setCurrentScreen('registration');
    } else if (currentScreen === 'main') {
      setCurrentScreen('survey');
    }
  };

  // Обработчик выхода
  const handleLogout = () => {
    localStorage.clear();
    setUserData(null);
    setDirection('backward');
    setCurrentScreen('registration');
  };

  // Анимации для переходов
  const pageVariants = {
    initial: (direction) => ({
      x: direction === 'forward' ? 300 : -300,
      opacity: 0
    }),
    in: {
      x: 0,
      opacity: 1
    },
    out: (direction) => ({
      x: direction === 'forward' ? -300 : 300,
      opacity: 0
    })
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.5
  };

  // Рендерим текущий экран с анимацией
  const renderCurrentScreen = () => {
    let screenComponent;

    switch (currentScreen) {
      case 'registration':
        screenComponent = <Registration onComplete={handleRegistrationComplete} />;
        break;
      case 'survey':
        screenComponent = (
          <Survey 
            onComplete={handleSurveyComplete} 
            onGoBack={handleGoBack}
          />
        );
        break;
      case 'main':
        screenComponent = <MainApp userData={userData} onLogout={handleLogout} />;
        break;
      default:
        screenComponent = <Registration onComplete={handleRegistrationComplete} />;
    }

    return (
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentScreen}
          custom={direction}
          initial="initial"
          animate="in"
          exit="out"
          variants={pageVariants}
          transition={pageTransition}
          className="screen-container"
        >
          {screenComponent}
        </motion.div>
      </AnimatePresence>
    );
  };

  return (
    <div className="App">
      {renderCurrentScreen()}
    </div>
  );
}

export default App;