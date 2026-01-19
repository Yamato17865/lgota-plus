import React, { useState } from 'react';
import './Survey.css';

function Survey({ onComplete, onGoBack }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [surveyData, setSurveyData] = useState({
    age: '',
    gender: '',
    familyStatus: '',
    employment: '',
    income: '',
    education: '',
    hasChildren: false,
    childrenCount: 0,
    hasDisability: false,
    disabilityGroup: '',
    isVeteran: false,
    isPensioner: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSurveyData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const nextStep = () => {
    setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    if (currentStep === 1) {
      onGoBack();
    } else {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onComplete(surveyData);
  };

  // Шаг 1: Основная информация
  const renderStep1 = () => (
    <div className="survey-step">
      <h2>Основная информация</h2>
      
      <div className="form-group">
        <label>Возраст</label>
        <select name="age" value={surveyData.age} onChange={handleInputChange} required>
          <option value="">Выберите возраст</option>
          <option value="under18">До 18 лет</option>
          <option value="18-25">18-25 лет</option>
          <option value="26-35">26-35 лет</option>
          <option value="36-45">36-45 лет</option>
          <option value="46-55">46-55 лет</option>
          <option value="56-65">56-65 лет</option>
          <option value="over65">Старше 65 лет</option>
        </select>
      </div>

      <div className="form-group">
        <label>Пол</label>
        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="gender"
              value="male"
              checked={surveyData.gender === 'male'}
              onChange={handleInputChange}
              required
            />
            Мужской
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="female"
              checked={surveyData.gender === 'female'}
              onChange={handleInputChange}
            />
            Женский
          </label>
        </div>
      </div>

      <div className="form-group">
        <label>Семейное положение</label>
        <select name="familyStatus" value={surveyData.familyStatus} onChange={handleInputChange} required>
          <option value="">Выберите статус</option>
          <option value="single">Не женат/Не замужем</option>
          <option value="married">Женат/Замужем</option>
          <option value="divorced">Разведен(а)</option>
          <option value="widowed">Вдовец/Вдова</option>
        </select>
      </div>
    </div>
  );

  // Шаг 2: Социальный статус
  const renderStep2 = () => (
    <div className="survey-step">
      <h2>Социальный статус</h2>
      
      <div className="form-group">
        <label>Трудоустройство</label>
        <select name="employment" value={surveyData.employment} onChange={handleInputChange} required>
          <option value="">Выберите вариант</option>
          <option value="employed">Работаю</option>
          <option value="unemployed">Не работаю</option>
          <option value="student">Студент</option>
          <option value="retired">Пенсионер</option>
          <option value="disabled">Инвалид</option>
        </select>
      </div>

      <div className="form-group">
        <label>Уровень дохода (в месяц)</label>
        <select name="income" value={surveyData.income} onChange={handleInputChange} required>
          <option value="">Выберите доход</option>
          <option value="under20">До 20,000₽</option>
          <option value="20-40">20,000 - 40,000₽</option>
          <option value="40-60">40,000 - 60,000₽</option>
          <option value="60-100">60,000 - 100,000₽</option>
          <option value="over100">Свыше 100,000₽</option>
        </select>
      </div>

      <div className="form-group">
        <label>Образование</label>
        <select name="education" value={surveyData.education} onChange={handleInputChange} required>
          <option value="">Выберите образование</option>
          <option value="school">Среднее</option>
          <option value="college">Среднее специальное</option>
          <option value="bachelor">Высшее (бакалавр)</option>
          <option value="master">Высшее (магистр)</option>
          <option value="phd">Ученая степень</option>
        </select>
      </div>
    </div>
  );

  // Шаг 3: Особые условия
  const renderStep3 = () => (
    <div className="survey-step">
      <h2>Особые условия</h2>
      
      <div className="checkbox-group">
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="hasChildren"
            checked={surveyData.hasChildren}
            onChange={handleInputChange}
          />
          Есть дети
        </label>

        {surveyData.hasChildren && (
          <div className="form-group">
            <label>Количество детей</label>
            <input
              type="number"
              name="childrenCount"
              value={surveyData.childrenCount}
              onChange={handleInputChange}
              min="0"
              max="10"
            />
          </div>
        )}

        <label className="checkbox-label">
          <input
            type="checkbox"
            name="hasDisability"
            checked={surveyData.hasDisability}
            onChange={handleInputChange}
          />
          Есть инвалидность
        </label>

        {surveyData.hasDisability && (
          <div className="form-group">
            <label>Группа инвалидности</label>
            <select name="disabilityGroup" value={surveyData.disabilityGroup} onChange={handleInputChange}>
              <option value="">Выберите группу</option>
              <option value="1">1 группа</option>
              <option value="2">2 группа</option>
              <option value="3">3 группа</option>
              <option value="child">Инвалид с детства</option>
            </select>
          </div>
        )}

        <label className="checkbox-label">
          <input
            type="checkbox"
            name="isVeteran"
            checked={surveyData.isVeteran}
            onChange={handleInputChange}
          />
          Ветеран боевых действий
        </label>

        <label className="checkbox-label">
          <input
            type="checkbox"
            name="isPensioner"
            checked={surveyData.isPensioner}
            onChange={handleInputChange}
          />
          Пенсионер
        </label>
      </div>
    </div>
  );

  // Шаг 4: Заключительный
  const renderStep4 = () => (
    <div className="survey-step">
      <h2>Почти готово!</h2>
      <p>На основе ваших ответов мы подберем подходящие льготы и пособия.</p>
      
      <div className="summary">
        <h3>Ваш профиль:</h3>
        <p><strong>Возраст:</strong> {surveyData.age}</p>
        <p><strong>Статус:</strong> {surveyData.employment}</p>
        {surveyData.hasChildren && <p><strong>Дети:</strong> {surveyData.childrenCount}</p>}
        {surveyData.hasDisability && <p><strong>Инвалидность:</strong> {surveyData.disabilityGroup} группа</p>}
      </div>
    </div>
  );

  return (
    <div className="survey-page">
      <div className="survey-container">
        <div className="survey-header">
          <button 
            className="back-button"
            onClick={onGoBack}
            title="Вернуться к регистрации"
          >
            ← Назад
          </button>
          <h1>Анкета для подбора льгот</h1>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{width: `${(currentStep / 4) * 100}%`}}
            ></div>
          </div>
          <p>Шаг {currentStep} из 4</p>
        </div>

        <form onSubmit={handleSubmit}>
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}

          <div className="navigation-buttons">
            <button type="button" onClick={prevStep} className="nav-btn prev-btn">
              {currentStep === 1 ? 'К регистрации' : 'Назад'}
            </button>
            
            {currentStep < 4 ? (
              <button type="button" onClick={nextStep} className="nav-btn next-btn">
                Далее
              </button>
            ) : (
              <button type="submit" className="nav-btn submit-btn">
                Получить рекомендации
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default Survey;