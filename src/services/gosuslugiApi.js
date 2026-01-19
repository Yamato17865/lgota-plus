import axios from 'axios';
import qs from 'qs';

// Конфигурация для тестовой среды Госуслуг
const GOSUSLUGI_CONFIG = {
  // Эти данные нужно получить при регистрации приложения на gosuslugi.ru
  client_id: 'your-client-id', // Замените на реальный ID
  redirect_uri: 'http://localhost:3000/auth/callback', // URL для callback
  scope: 'openid profile fullname birthdate', // Запрашиваемые разрешения
  auth_url: 'https://esia.gosuslugi.ru/aas/oauth2/ac',
  token_url: 'https://esia.gosuslugi.ru/aas/oauth2/te',
  api_url: 'https://esia.gosuslugi.ru/rs/prns'
};

class GosuslugiService {
  // Генерация URL для авторизации через Госуслуги
  static getAuthUrl() {
    const params = {
      client_id: GOSUSLUGI_CONFIG.client_id,
      redirect_uri: GOSUSLUGI_CONFIG.redirect_uri,
      scope: GOSUSLUGI_CONFIG.scope,
      response_type: 'code',
      access_type: 'online',
      state: this.generateState(),
      timestamp: new Date().toISOString()
    };

    return `${GOSUSLUGI_CONFIG.auth_url}?${qs.stringify(params)}`;
  }

  // Генерация случайного state для безопасности
  static generateState() {
    return Math.random().toString(36).substring(2, 15) + 
           Math.random().toString(36).substring(2, 15);
  }

  // Получение токена по коду авторизации
  static async getToken(authCode) {
    try {
      const tokenResponse = await axios.post(GOSUSLUGI_CONFIG.token_url, qs.stringify({
        client_id: GOSUSLUGI_CONFIG.client_id,
        code: authCode,
        grant_type: 'authorization_code',
        redirect_uri: GOSUSLUGI_CONFIG.redirect_uri
      }), {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      });

      return tokenResponse.data;
    } catch (error) {
      console.error('Token error:', error);
      throw new Error('Ошибка получения токена');
    }
  }

  // Получение данных пользователя
  static async getUserInfo(accessToken) {
    try {
      const userResponse = await axios.get(`${GOSUSLUGI_CONFIG.api_url}`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      return userResponse.data;
    } catch (error) {
      console.error('User info error:', error);
      throw new Error('Ошибка получения данных пользователя');
    }
  }

  // Мок-данные для демонстрации (пока не получили реальные ключи)
  static getMockUserData() {
    return {
      firstName: 'Иван',
      lastName: 'Иванов',
      middleName: 'Иванович',
      birthDate: '1985-05-15',
      snils: '123-456-789 00',
      email: 'ivanov@example.com',
      benefits: [
        {
          id: 1,
          title: 'Пособие по уходу за ребенком',
          amount: '15,000₽',
          status: 'активно'
        },
        {
          id: 2, 
          title: 'Налоговый вычет',
          amount: '5,200₽',
          status: 'активно'
        }
      ]
    };
  }

  // Симуляция получения льгот пользователя
  static async getUserBenefits(accessToken) {
    // В реальности здесь будет запрос к API Госуслуг
    // Пока используем мок-данные
    return this.getMockUserData().benefits;
  }
}

export default GosuslugiService;