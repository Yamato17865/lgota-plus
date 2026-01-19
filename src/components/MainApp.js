import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import GosuslugiAuth from './GosuslugiAuth';
import './MainApp.css';

// База данных льгот с категориями
const benefitsData = [
  // === ЛЬГОТЫ ДЛЯ СЕМЕЙ С ДЕТЬМИ (10 льгот) ===
  {
    id: 1,
    title: 'Материнский капитал',
    description: 'Государственная поддержка семей при рождении детей',
    category: 'дети',
    userCategories: ['родитель', 'многодетный'],
    amount: 'до 912,162₽',
    deadline: 'До достижения ребенком 18 лет',
    requirements: ['Наличие детей', 'Гражданство РФ'],
    popular: true
  },
  {
    id: 2,
    title: 'Пособие по уходу за ребенком',
    description: 'Ежемесячные выплаты по уходу за ребенком до 1.5 лет',
    category: 'дети',
    userCategories: ['родитель'],
    amount: 'от 10,103₽ до 68,995₽',
    deadline: 'До 1.5 лет ребенка',
    requirements: ['Наличие ребенка до 1.5 лет'],
    popular: true
  },
  {
    id: 3,
    title: 'Выплаты на детей от 3 до 7 лет',
    description: 'Ежемесячные выплаты на детей дошкольного возраста',
    category: 'дети',
    userCategories: ['родитель', 'малоимущий'],
    amount: '50-100% прожиточного минимума',
    deadline: 'До 7 лет ребенка',
    requirements: ['Возраст ребенка 3-7 лет', 'Низкий доход'],
    popular: true
  },
  {
    id: 4,
    title: 'Выплаты на детей от 8 до 17 лет',
    description: 'Ежемесячные выплаты на детей школьного возраста',
    category: 'дети',
    userCategories: ['родитель', 'малоимущий'],
    amount: '50-100% прожиточного минимума',
    deadline: 'До 17 лет ребенка',
    requirements: ['Возраст ребенка 8-17 лет', 'Низкий доход'],
    popular: false
  },
  {
    id: 5,
    title: 'Единовременное пособие при рождении',
    description: 'Разовое пособие при рождении ребенка',
    category: 'дети',
    userCategories: ['родитель'],
    amount: '26,942₽',
    deadline: 'В течение 6 месяцев после рождения',
    requirements: ['Рождение ребенка'],
    popular: false
  },
  {
    id: 6,
    title: 'Льготная ипотека для семей с детьми',
    description: 'Ипотека по сниженной ставке для семей с детьми',
    category: 'дети',
    userCategories: ['родитель', 'многодетный'],
    amount: 'Ставка от 6%',
    deadline: 'До исполнения ребенком 18 лет',
    requirements: ['Наличие детей', 'Возраст до 50 лет'],
    popular: true
  },
  {
    id: 7,
    title: 'Земля для многодетных семей',
    description: 'Предоставление земельного участка многодетным семьям',
    category: 'дети',
    userCategories: ['многодетный'],
    amount: 'Участок до 15 соток',
    deadline: 'Очередь',
    requirements: ['3 и более детей', 'Гражданство РФ'],
    popular: true
  },
  {
    id: 8,
    title: 'Бесплатное питание в школах',
    description: 'Бесплатное питание для школьников из многодетных семей',
    category: 'дети',
    userCategories: ['многодетный', 'малоимущий'],
    amount: '100% компенсация',
    deadline: 'На время обучения',
    requirements: ['Обучение в школе', 'Многодетная/малоимущая семья'],
    popular: false
  },
  {
    id: 9,
    title: 'Компенсация за детский сад',
    description: 'Возмещение части родительской платы за детский сад',
    category: 'дети',
    userCategories: ['родитель', 'многодетный'],
    amount: '20-70% от платы',
    deadline: 'Ежемесячно',
    requirements: ['Посещение детского сада'],
    popular: false
  },
  {
    id: 10,
    title: 'Пособие беременным',
    description: 'Выплаты женщинам, вставшим на учет в ранние сроки беременности',
    category: 'дети',
    userCategories: ['родитель'],
    amount: '50% прожиточного минимума',
    deadline: 'До родов',
    requirements: ['Постановка на учет до 12 недель'],
    popular: false
  },

  // === ЛЬГОТЫ ДЛЯ ПЕНСИОНЕРОВ (8 льгот) ===
  {
    id: 11,
    title: 'Компенсация взносов на капремонт',
    description: 'Льготы по оплате капитального ремонта для пенсионеров',
    category: 'пенсионеры',
    userCategories: ['пенсионер'],
    amount: '50-100% компенсация',
    deadline: 'Постоянно',
    requirements: ['Возраст старше 70 лет'],
    popular: true
  },
  {
    id: 12,
    title: 'Социальная доплата к пенсии',
    description: 'Доплата к пенсии если доход ниже прожиточного минимума',
    category: 'пенсионеры',
    userCategories: ['пенсионер', 'малоимущий'],
    amount: 'Индивидуально',
    deadline: 'Ежемесячно',
    requirements: ['Пенсионер', 'Низкий доход'],
    popular: false
  },
  {
    id: 13,
    title: 'Льготы на лекарства для пенсионеров',
    description: 'Скидки на лекарственные препараты',
    category: 'пенсионеры',
    userCategories: ['пенсионер'],
    amount: 'до 50% скидка',
    deadline: 'Постоянно',
    requirements: ['Пенсионное удостоверение'],
    popular: true
  },
  {
    id: 14,
    title: 'Бесплатный проезд в транспорте',
    description: 'Бесплатный проезд в городском транспорте',
    category: 'пенсионеры',
    userCategories: ['пенсионер'],
    amount: '100% скидка',
    deadline: 'Ежемесячно',
    requirements: ['Пенсионное удостоверение'],
    popular: false
  },
  {
    id: 15,
    title: 'Налоговые льготы на имущество',
    description: 'Освобождение от уплаты налога на имущество',
    category: 'пенсионеры',
    userCategories: ['пенсионер'],
    amount: '100% освобождение',
    deadline: 'Постоянно',
    requirements: ['Пенсионер'],
    popular: true
  },
  {
    id: 16,
    title: 'Санитарно-курортное лечение',
    description: 'Бесплатное или льготное санаторно-курортное лечение',
    category: 'пенсионеры',
    userCategories: ['пенсионер'],
    amount: 'Раз в год',
    deadline: 'Ежегодно',
    requirements: ['Медицинские показания'],
    popular: false
  },
  {
    id: 17,
    title: 'Льготы по транспортному налогу',
    description: 'Освобождение от уплаты транспортного налога',
    category: 'пенсионеры',
    userCategories: ['пенсионер'],
    amount: '100% освобождение',
    deadline: 'Ежегодно',
    requirements: ['Пенсионер', 'Один автомобиль'],
    popular: false
  },
  {
    id: 18,
    title: 'Доплата за иждивенцев',
    description: 'Увеличение пенсии за нетрудоспособных членов семьи',
    category: 'пенсионеры',
    userCategories: ['пенсионер'],
    amount: '1/3 от фиксированной выплаты',
    deadline: 'Ежемесячно',
    requirements: ['Наличие иждивенцев'],
    popular: false
  },

  // === ЛЬГОТЫ ДЛЯ ИНВАЛИДОВ (7 льгот) ===
  {
    id: 19,
    title: 'Льготы на ЖКУ для инвалидов',
    description: 'Компенсация 50% расходов на коммунальные услуги',
    category: 'инвалиды',
    userCategories: ['инвалид'],
    amount: '50% скидка',
    deadline: 'Постоянно',
    requirements: ['Наличие инвалидности'],
    popular: true
  },
  {
    id: 20,
    title: 'Социальная пенсия по инвалидности',
    description: 'Ежемесячные выплаты для людей с инвалидностью',
    category: 'инвалиды',
    userCategories: ['инвалид'],
    amount: 'от 7,841₽ до 17,648₽',
    deadline: 'Ежемесячно',
    requirements: ['Наличие группы инвалидности'],
    popular: true
  },
  {
    id: 21,
    title: 'Технические средства реабилитации',
    description: 'Бесплатное обеспечение средствами реабилитации',
    category: 'инвалиды',
    userCategories: ['инвалид'],
    amount: '100% компенсация',
    deadline: 'По необходимости',
    requirements: ['Индивидуальная программа реабилитации'],
    popular: false
  },
  {
    id: 22,
    title: 'Парковочное разрешение для инвалидов',
    description: 'Бесплатная парковка на специальных местах',
    category: 'инвалиды',
    userCategories: ['инвалид'],
    amount: 'Бесплатная парковка',
    deadline: 'Постоянно',
    requirements: ['Наличие инвалидности', 'Транспортное средство'],
    popular: false
  },
  {
    id: 23,
    title: 'Льготы на протезирование',
    description: 'Бесплатное зубопротезирование и протезирование конечностей',
    category: 'инвалиды',
    userCategories: ['инвалид'],
    amount: '100% компенсация',
    deadline: 'По медицинским показаниям',
    requirements: ['Наличие инвалидности'],
    popular: false
  },
  {
    id: 24,
    title: 'Льготы на обучение',
    description: 'Бесплатное образование в вузах для инвалидов',
    category: 'инвалиды',
    userCategories: ['инвалид'],
    amount: 'Обучение за счет бюджета',
    deadline: 'На время обучения',
    requirements: ['Успешная сдача экзаменов'],
    popular: false
  },
  {
    id: 25,
    title: 'Компенсация расходов на такси',
    description: 'Возмещение затрат на такси для инвалидов',
    category: 'инвалиды',
    userCategories: ['инвалид'],
    amount: 'до 5,000₽ в месяц',
    deadline: 'Ежемесячно',
    requirements: ['Инвалидность 1-2 группы'],
    popular: false
  },

  // === ЛЬГОТЫ ДЛЯ МАЛОИМУЩИХ (6 льгот) ===
  {
    id: 26,
    title: 'Социальный контракт',
    description: 'Финансовая помощь для преодоления трудной жизненной ситуации',
    category: 'малоимущие',
    userCategories: ['малоимущий'],
    amount: 'до 350,000₽',
    deadline: 'На период до 1 года',
    requirements: ['Низкий доход'],
    popular: true
  },
  {
    id: 27,
    title: 'Субсидии на ЖКУ',
    description: 'Помощь в оплате коммунальных услуг',
    category: 'малоимущие',
    userCategories: ['малоимущий'],
    amount: 'до 100% компенсации',
    deadline: 'Ежемесячно',
    requirements: ['Высокие расходы на ЖКУ', 'Низкий доход'],
    popular: false
  },
  {
    id: 28,
    title: 'Адресная помощь продуктами',
    description: 'Выдача продуктовых наборов малоимущим семьям',
    category: 'малоимущие',
    userCategories: ['малоимущий'],
    amount: 'Продуктовый набор',
    deadline: 'Ежемесячно',
    requirements: ['Доход ниже прожиточного минимума'],
    popular: false
  },
  {
    id: 29,
    title: 'Льготы на образование',
    description: 'Бесплатное второе высшее образование для малоимущих',
    category: 'малоимущие',
    userCategories: ['малоимущий', 'студент'],
    amount: 'Обучение за счет бюджета',
    deadline: 'На время обучения',
    requirements: ['Низкий доход', 'Успешная сдача экзаменов'],
    popular: false
  },
  {
    id: 30,
    title: 'Бесплатная юридическая помощь',
    description: 'Юридические консультации за счет государства',
    category: 'малоимущие',
    userCategories: ['малоимущий'],
    amount: '100% компенсация',
    deadline: 'По необходимости',
    requirements: ['Доход ниже прожиточного минимума'],
    popular: false
  },
  {
    id: 31,
    title: 'Льготы на проезд к месту лечения',
    description: 'Компенсация проезда к месту санаторно-курортного лечения',
    category: 'малоимущие',
    userCategories: ['малоимущий'],
    amount: '100% компенсация',
    deadline: 'Раз в год',
    requirements: ['Медицинские показания'],
    popular: false
  },

  // === ЛЬГОТЫ ДЛЯ ВЕТЕРАНОВ (6 льгот) ===
  {
    id: 32,
    title: 'ЕДВ для ветеранов боевых действий',
    description: 'Ежемесячная денежная выплата',
    category: 'ветераны',
    userCategories: ['ветеран'],
    amount: '4,159₽',
    deadline: 'Ежемесячно',
    requirements: ['Удостоверение ветерана'],
    popular: true
  },
  {
    id: 33,
    title: 'Льготы по оплате ЖКУ ветеранам',
    description: 'Компенсация расходов на коммунальные услуги',
    category: 'ветераны',
    userCategories: ['ветеран'],
    amount: '50% скидка',
    deadline: 'Ежемесячно',
    requirements: ['Статус ветерана'],
    popular: false
  },
  {
    id: 34,
    title: 'Налоговые льготы для ветеранов',
    description: 'Освобождение от некоторых налогов',
    category: 'ветераны',
    userCategories: ['ветеран'],
    amount: '100% освобождение',
    deadline: 'Постоянно',
    requirements: ['Статус ветерана'],
    popular: false
  },
  {
    id: 35,
    title: 'Внеочередное медицинское обслуживание',
    description: 'Обслуживание без очереди в медучреждениях',
    category: 'ветераны',
    userCategories: ['ветеран'],
    amount: 'Вне очереди',
    deadline: 'Постоянно',
    requirements: ['Удостоверение ветерана'],
    popular: false
  },
  {
    id: 36,
    title: 'Льготы на протезирование для ветеранов',
    description: 'Бесплатное протезирование конечностей и зубов',
    category: 'ветераны',
    userCategories: ['ветеран'],
    amount: '100% компенсация',
    deadline: 'По медицинским показаниям',
    requirements: ['Статус ветерана'],
    popular: false
  },
  {
    id: 37,
    title: 'Единовременная выплата ко Дню Победы',
    description: 'Разовая выплата к праздничным датам',
    category: 'ветераны',
    userCategories: ['ветеран'],
    amount: '10,000₽',
    deadline: 'Ежегодно',
    requirements: ['Статус ветерана ВОВ'],
    popular: false
  },

  // === ЛЬГОТЫ ДЛЯ СТУДЕНТОВ (5 льгот) ===
  {
    id: 38,
    title: 'Социальная стипендия',
    description: 'Дополнительная стипендия для студентов из малоимущих семей',
    category: 'студенты',
    userCategories: ['студент', 'малоимущий'],
    amount: 'от 2,227₽',
    deadline: 'На время обучения',
    requirements: ['Обучение на бюджете', 'Низкий доход семьи'],
    popular: true
  },
  {
    id: 39,
    title: 'Льготный проезд в транспорте',
    description: 'Скидка на проезд в общественном транспорте',
    category: 'студенты',
    userCategories: ['студент'],
    amount: '50% скидка',
    deadline: 'На время обучения',
    requirements: ['Студенческий билет'],
    popular: false
  },
  {
    id: 40,
    title: 'Льготы на железнодорожные билеты',
    description: 'Скидка на проезд в поездах дальнего следования',
    category: 'студенты',
    userCategories: ['студент'],
    amount: '25-50% скидка',
    deadline: 'В учебный период',
    requirements: ['Очная форма обучения'],
    popular: false
  },
  {
    id: 41,
    title: 'Бесплатное посещение музеев',
    description: 'Бесплатный вход в государственные музеи',
    category: 'студенты',
    userCategories: ['студент'],
    amount: '100% скидка',
    deadline: 'На время обучения',
    requirements: ['Студенческий билет'],
    popular: false
  },
  {
    id: 42,
    title: 'Отсрочка от армии',
    description: 'Отсрочка от призыва на военную службу',
    category: 'студенты',
    userCategories: ['студент'],
    amount: 'На время обучения',
    deadline: 'До окончания вуза',
    requirements: ['Очная форма обучения', 'Аккредитованный вуз'],
    popular: true
  },

  // === ОБЩИЕ ЛЬГОТЫ (8 льгот) ===
  {
    id: 43,
    title: 'Налоговые вычеты на лечение',
    description: 'Возврат 13% от суммы расходов на лечение',
    category: 'здоровье',
    userCategories: ['все'],
    amount: '13% от суммы',
    deadline: 'До 3 лет',
    requirements: ['Официальный доход'],
    popular: false
  },
  {
    id: 44,
    title: 'Налоговый вычет на образование',
    description: 'Возврат 13% от расходов на образование',
    category: 'образование',
    userCategories: ['все', 'студент'],
    amount: 'до 15,600₽ в год',
    deadline: 'До 3 лет',
    requirements: ['Официальный доход'],
    popular: false
  },
  {
    id: 45,
    title: 'Льготный проезд',
    description: 'Бесплатный или льготный проезд в общественном транспорте',
    category: 'транспорт',
    userCategories: ['пенсионер', 'инвалид', 'студент'],
    amount: '100% или 50% скидка',
    deadline: 'Ежемесячно',
    requirements: ['Относиться к льготной категории'],
    popular: false
  },
  {
    id: 46,
    title: 'Компенсация за санаторно-курортное лечение',
    description: 'Возмещение расходов на лечение в санатории',
    category: 'здоровье',
    userCategories: ['все'],
    amount: 'до 50% стоимости',
    deadline: 'Ежегодно',
    requirements: ['Медицинские показания'],
    popular: false
  },
  {
    id: 47,
    title: 'Имущественный налоговый вычет',
    description: 'Возврат НДФЛ при покупке жилья',
    category: 'жилье',
    userCategories: ['все'],
    amount: 'до 260,000₽',
    deadline: 'До 3 лет',
    requirements: ['Покупка жилья', 'Официальный доход'],
    popular: true
  },
  {
    id: 48,
    title: 'Вычет на фитнес',
    description: 'Возврат части затрат на занятия спортом',
    category: 'здоровье',
    userCategories: ['все'],
    amount: '13% от суммы',
    deadline: 'Ежегодно',
    requirements: ['Официальный доход', 'Членство в фитнес-клубе'],
    popular: false
  },
  {
    id: 49,
    title: 'Льготы на ритуальные услуги',
    description: 'Компенсация расходов на погребение',
    category: 'социальные',
    userCategories: ['все'],
    amount: 'до 7,374₽',
    deadline: 'Однократно',
    requirements: ['Расходы на погребение'],
    popular: false
  },
  {
    id: 50,
    title: 'Компенсация за добровольчество',
    description: 'Выплаты волонтерам за транспортные расходы',
    category: 'социальные',
    userCategories: ['все'],
    amount: 'до 5,000₽ в месяц',
    deadline: 'Ежемесячно',
    requirements: ['Участие в волонтерской деятельности'],
    popular: false
  }
];

function MainApp({ userData, onLogout }) {
  const [benefits, setBenefits] = useState([]);
  const [filteredBenefits, setFilteredBenefits] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('все');
  const [favorites, setFavorites] = useState([]);
  const [userCategories, setUserCategories] = useState([]);
  const [showGosuslugiAuth, setShowGosuslugiAuth] = useState(false);
  const [gosuslugiUser, setGosuslugiUser] = useState(null);

  // Проверяем авторизацию Госуслуг при загрузке
  useEffect(() => {
    const gosuslugiData = localStorage.getItem('gosuslugiUser');
    const isGosuslugiAuth = localStorage.getItem('isGosuslugiAuth');
    
    if (gosuslugiData && isGosuslugiAuth) {
      setGosuslugiUser(JSON.parse(gosuslugiData));
    }
  }, []);

  // Загружаем и фильтруем льготы
  useEffect(() => {
    console.log('User data received:', userData);
    
    if (userData && userData.survey) {
      // Определяем категории пользователя
      const userCats = determineUserCategories(userData.survey);
      setUserCategories(userCats);
      console.log('User categories:', userCats);
      
      // Фильтруем льготы по категориям пользователя
      const personalizedBenefits = filterBenefitsByUserCategories(userCats);
      console.log('Personalized benefits:', personalizedBenefits);
      
      setBenefits(personalizedBenefits);
      setFilteredBenefits(personalizedBenefits);
    } else {
      // Если нет данных пользователя, показываем все льготы
      setBenefits(benefitsData);
      setFilteredBenefits(benefitsData);
      setUserCategories(['все']);
    }
  }, [userData]);

  // Фильтрация льгот по поиску и выбранной категории
  useEffect(() => {
    let filtered = benefits;
    
    if (searchTerm) {
      filtered = filtered.filter(benefit =>
        benefit.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        benefit.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        benefit.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedCategory !== 'все') {
      filtered = filtered.filter(benefit => benefit.category === selectedCategory);
    }
    
    setFilteredBenefits(filtered);
  }, [searchTerm, selectedCategory, benefits]);

  // Функция для определения категорий пользователя
  const determineUserCategories = (survey) => {
    const categories = [];
    
    // Дети и родители
    if (survey.hasChildren) {
      categories.push('родитель');
      if (survey.childrenCount >= 3) {
        categories.push('многодетный');
      }
    }
    
    // Пенсионеры
    if (survey.isPensioner || survey.age === 'over65' || survey.age === '56-65' || survey.employment === 'retired') {
      categories.push('пенсионер');
    }
    
    // Инвалиды
    if (survey.hasDisability) {
      categories.push('инвалид');
    }
    
    // Малоимущие
    if (survey.income === 'under20' || survey.income === '20-40') {
      categories.push('малоимущий');
    }
    
    // Ветераны
    if (survey.isVeteran) {
      categories.push('ветеран');
    }
    
    // Студенты
    if (survey.employment === 'student') {
      categories.push('студент');
    }
    
    // Безработные
    if (survey.employment === 'unemployed') {
      categories.push('безработный');
    }

    return categories.length > 0 ? categories : ['все'];
  };

  // Функция для фильтрации льгот по категориям пользователя
  const filterBenefitsByUserCategories = (userCats) => {
    return benefitsData.filter(benefit => {
      // Если льгота предназначена для "всех", показываем её
      if (benefit.userCategories.includes('все')) {
        return true;
      }
      
      // Проверяем, есть ли у пользователя хоть одна категория из требуемых для льготы
      return benefit.userCategories.some(category => 
        userCats.includes(category)
      );
    });
  };

  // Добавление в избранное
  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  // Обработка успешной авторизации через Госуслуги
  const handleGosuslugiAuthSuccess = (userData) => {
    setGosuslugiUser(userData);
    setShowGosuslugiAuth(false);
  };

  // Выход из Госуслуг
  const handleGosuslugiLogout = () => {
    localStorage.removeItem('gosuslugiUser');
    localStorage.removeItem('isGosuslugiAuth');
    setGosuslugiUser(null);
  };

  // Категории для фильтра
  const categories = ['все', 'дети', 'пенсионеры', 'инвалиды', 'малоимущие', 'ветераны', 'студенты', 'здоровье', 'транспорт', 'жилье', 'образование', 'социальные'];

  // Анимация для карточек
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  // Функция для красивого отображения категорий пользователя
  const displayUserCategories = (categories) => {
    const categoryNames = {
      'родитель': 'Родитель',
      'многодетный': 'Многодетный родитель',
      'пенсионер': 'Пенсионер',
      'инвалид': 'Инвалид',
      'малоимущий': 'Малоимущий',
      'ветеран': 'Ветеран',
      'студент': 'Студент',
      'безработный': 'Безработный',
      'все': 'Все категории'
    };
    
    return categories.map(cat => categoryNames[cat] || cat).join(', ');
  };

  // Показываем экран авторизации Госуслуг
  if (showGosuslugiAuth) {
    return (
      <GosuslugiAuth 
        onAuthSuccess={handleGosuslugiAuthSuccess}
        onBack={() => setShowGosuslugiAuth(false)}
      />
    );
  }

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>🅛+ Льгота+</h1>
          <p>Персональные льготы для вас</p>
          {userData && userData.survey && (
            <div className="user-profile">
              <div className="user-welcome">
                Добро пожаловать! Мы подобрали льготы специально для вашего профиля
              </div>
              <div className="user-categories">
                <strong>Ваш профиль:</strong> {displayUserCategories(userCategories)}
              </div>
            </div>
          )}
        </div>
        <div className="header-actions">
          {gosuslugiUser ? (
            <div className="gosuslugi-user">
              <span className="gosuslugi-badge">✅ {gosuslugiUser.firstName}</span>
              <button onClick={handleGosuslugiLogout} className="gosuslugi-logout-btn">
                Выйти
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setShowGosuslugiAuth(true)}
              className="gosuslugi-connect-btn"
            >
              Подключить Госуслуги
            </button>
          )}
          <div className="favorites-count">
            ❤️ {favorites.length}
          </div>
          <button 
            className="logout-btn"
            onClick={onLogout}
          >
            Выйти
          </button>
        </div>
      </header>

      {/* Поиск и фильтры */}
      <div className="search-filters">
        <div className="search-container">
          <input 
            type="text" 
            placeholder="🔍 Поиск льгот..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="categories">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Основной контент */}
      <main className="main-content">
        <div className="benefits-stats">
          <div className="stat-card">
            <h3>Подобрано льгот</h3>
            <p>{benefits.length}</p>
          </div>
          <div className="stat-card">
            <h3>Подходят вам</h3>
            <p>{filteredBenefits.length}</p>
          </div>
          <div className="stat-card">
            <h3>В избранном</h3>
            <p>{favorites.length}</p>
          </div>
        </div>

        {/* Сетка льгот */}
        <div className="benefits-grid">
          {filteredBenefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: index * 0.1 }}
              className={`benefit-card ${benefit.popular ? 'popular' : ''}`}
            >
              {benefit.popular && <div className="popular-badge">🔥 Рекомендуем</div>}
              
              <div className="card-header">
                <h3>{benefit.title}</h3>
                <button 
                  className={`favorite-btn ${favorites.includes(benefit.id) ? 'active' : ''}`}
                  onClick={() => toggleFavorite(benefit.id)}
                >
                  {favorites.includes(benefit.id) ? '❤️' : '🤍'}
                </button>
              </div>
              
              <p className="benefit-description">{benefit.description}</p>
              
              <div className="benefit-details">
                <div className="detail-item">
                  <span className="detail-label">Размер:</span>
                  <span className="detail-value amount">{benefit.amount}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Срок:</span>
                  <span className="detail-value">{benefit.deadline}</span>
                </div>
                {benefit.requirements && (
                  <div className="detail-item">
                    <span className="detail-label">Требования:</span>
                    <span className="detail-value requirements">{benefit.requirements.join(', ')}</span>
                  </div>
                )}
              </div>
              
              <div className="card-footer">
                <span className="category-tag">{benefit.category}</span>
                <button className="details-btn">Подробнее</button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredBenefits.length === 0 && (
          <div className="no-results">
            <h3>😕 По вашему запросу ничего не найдено</h3>
            <p>Попробуйте изменить поисковый запрос или выбрать другую категорию</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default MainApp;