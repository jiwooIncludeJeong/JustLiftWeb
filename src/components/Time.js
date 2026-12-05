import '../App.css';
import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import Button from './Button';

const PRESETS = [30, 60, 90, 120];

const formatPreset = (s) => (s < 60 ? `${s}초` : s % 60 === 0 ? `${s / 60}분` : `${Math.floor(s / 60)}분 ${s % 60}초`);

const Time = () => {
  const [sec, setSec] = useState('60');
  const history = useHistory();

  const value = Number(sec);
  const isValid = sec !== '' && Number.isInteger(value) && value > 0;

  const handleChange = (event) => {
    // 숫자만 허용하고, 빈 칸은 그대로 둔다 (지우는 중일 수 있으므로)
    setSec(event.target.value.replace(/[^0-9]/g, ''));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isValid) history.push(`/main/${value}`);
  };

  return (
    <main className="frame">
      <header className="header">
        <h1 className="title">쉬는 시간 설정</h1>
        <p className="subtitle">세트 사이에 쉴 시간을 골라주세요.</p>
      </header>

      <form className="card" onSubmit={handleSubmit}>
        <div className="presets">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              className={`chip ${value === p ? 'chip--active' : ''}`}
              onClick={() => setSec(String(p))}
            >
              {formatPreset(p)}
            </button>
          ))}
        </div>

        <label className="field">
          <span className="field__label">직접 입력</span>
          <span className="field__control">
            <input
              className="timeSet"
              type="text"
              inputMode="numeric"
              name="sec"
              placeholder="0"
              value={sec}
              onChange={handleChange}
              aria-invalid={!isValid}
            />
            <span className="field__unit">초</span>
          </span>
          <span className={`field__hint ${isValid ? '' : 'field__hint--error'}`}>
            {isValid ? `${formatPreset(value)} 동안 쉬어요` : '1초 이상의 숫자를 입력해주세요'}
          </span>
        </label>

        <Button type="submit" size="large" disabled={!isValid}>
          시작하기
        </Button>
      </form>
    </main>
  );
};

export default Time;
