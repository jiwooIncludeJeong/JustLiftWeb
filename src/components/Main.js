import '../App.css';
import React, { useState } from 'react';
import { CountdownCircleTimer } from 'react-countdown-circle-timer';
import { useHistory } from 'react-router-dom';
import Button from './Button';

const DEFAULT_SEC = 60;

const pad = (n) => String(n).padStart(2, '0');

const renderTime = ({ remainingTime }) => {
  if (remainingTime === 0) {
    return <div className="timer timer--done">쉬는 시간 종료</div>;
  }
  return (
    <div className="timer">
      <div className="timer__label">남은 시간</div>
      <div className="timer__value">
        {pad(Math.floor(remainingTime / 60))}:{pad(remainingTime % 60)}
      </div>
    </div>
  );
};

const Main = ({ match }) => {
  const parsed = Number(match.params.sec);
  const sec = Number.isInteger(parsed) && parsed > 0 ? parsed : DEFAULT_SEC;

  const [key, setKey] = useState(0);
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(false);
  const history = useHistory();

  const resetTimer = () => {
    setRunning(false);
    setKey((k) => k + 1);
  };

  return (
    <main className="frame">
      <header className="header">
        <p className="subtitle">완료한 세트</p>
        <h1 className="set-count">
          <span className="set-count__num">{count}</span>
          <span className="set-count__unit">세트</span>
        </h1>
      </header>

      <div className="timer-wrapper">
        <CountdownCircleTimer
          key={key}
          size={260}
          strokeWidth={14}
          trailColor="#E6ECF1"
          onComplete={() => {
            setCount((c) => c + 1);
            resetTimer();
          }}
          isPlaying={running}
          duration={sec}
          colors={[
            ['#004777', 0.4],
            ['#F7B801', 0.4],
            ['#A30000'],
          ]}
        >
          {renderTime}
        </CountdownCircleTimer>
      </div>

      <div className="actions">
        <Button
          size="large"
          variant={running ? 'pause' : 'primary'}
          onClick={() => setRunning((r) => !r)}
        >
          {running ? '일시정지' : '시작'}
        </Button>

        <div className="actions__row">
          <Button variant="secondary" onClick={resetTimer}>시간 초기화</Button>
          <Button variant="secondary" onClick={() => setCount(0)}>세트 초기화</Button>
        </div>

        <Button variant="ghost" onClick={() => history.push('/')}>
          쉬는 시간 다시 설정
        </Button>
      </div>
    </main>
  );
};

export default Main;
