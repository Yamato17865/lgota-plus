import React, { useState } from 'react';
import GosuslugiService from '../services/gosuslugiApi';
import './GosuslugiAuth.css';

function GosuslugiAuth({ onAuthSuccess, onBack }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGosuslugiAuth = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // В реальном приложении здесь будет редирект на Госуслуги
      // Для демонстрации используем мок-данные
      
      // Имитация задержки запроса
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Получаем мок-данные пользователя
      const userData = GosuslugiService.getMockUserData();
      
      // Сохраняем в localStorage
      localStorage.setItem('gosuslugiUser', JSON.stringify(userData));
      localStorage.setItem('isGosuslugiAuth', 'true');
      
      onAuthSuccess(userData);
      
    } catch (err) {
      setError('Ошибка авторизации через Госуслуги');
      console.error('Auth error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="gosuslugi-auth-page">
      <div className="gosuslugi-container">
        <button className="back-button" onClick={onBack}>
          ← Назад
        </button>

        <div className="gosuslugi-header">
          <div className="gosuslugi-logo">
            <img src="/gosuslugi-logo.png" alt="Госуслуги" />
          </div>
          <h1>Вход через Госуслуги</h1>
          <p>Для получения актуальных данных о ваших льготах</p>
        </div>

        <div className="auth-benefits">
          <h3>После авторизации вы получите:</h3>
          <ul>
            <li>✅ Актуальный список ваших льгот</li>
            <li>✅ Точные суммы выплат</li>
            <li>✅ Статус оформления документов</li>
            <li>✅ Автоматическое обновление данных</li>
          </ul>
        </div>

        <div className="auth-button-container">
          <button 
            className={`gosuslugi-auth-btn ${loading ? 'loading' : ''}`}
            onClick={handleGosuslugiAuth}
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="spinner"></div>
                Подключение к Госуслугам...
              </>
            ) : (
              'Войти через Госуслуги'
            )}
          </button>
        </div>

        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}

        <div className="auth-info">
          <p>
            <strong>Демо-режим:</strong> В настоящее время приложение работает с тестовыми данными. 
            Для полноценной интеграции требуется регистрация на <a href="https://gosuslugi.ru" target="_blank" rel="noopener noreferrer">портале Госуслуг</a>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default GosuslugiAuth;