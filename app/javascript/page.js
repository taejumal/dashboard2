"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

function Person(name) {
  this.name = name;
}
Person.prototype.greet = function () {
  return `안녕하세요, ${this.name}입니다.`;
};

class Vehicle {
  constructor(brand, type) {
    this.brand = brand;
    this.type = type;
  }

  describe() {
    return `${this.brand} ${this.type}`;
  }
}

class Bicycle extends Vehicle {
  constructor(brand, type, gears) {
    super(brand, type);
    this.gears = gears;
  }

  describe() {
    return `${super.describe()} · ${this.gears}단 기어`;
  }
}

export default function JavaScriptLabPage() {
  const [message, setMessage] = useState("버튼을 눌러 타이머를 실행해보세요.");
  const [ticks, setTicks] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [callbackMessage, setCallbackMessage] = useState("아직 실행 전이에요.");
  const timeoutRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => () => {
    clearTimeout(timeoutRef.current);
    clearInterval(intervalRef.current);
  }, []);

  function startTimeout() {
    clearTimeout(timeoutRef.current);
    setMessage("3초 뒤에 콜백 함수가 실행됩니다…");
    timeoutRef.current = setTimeout(() => setMessage("⏰ setTimeout 콜백이 실행됐어요!"), 3000);
  }

  function startInterval() {
    if (intervalRef.current) return;
    setIsRunning(true);
    intervalRef.current = setInterval(() => setTicks((value) => value + 1), 1000);
  }

  function stopInterval() {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setIsRunning(false);
  }

  function runTask(callback) {
    setCallbackMessage(callback());
  }

  const welcome = (name = "학습자") => `반가워요, ${name}!`;
  const person = new Person("김성환");
  const bicycle = new Bicycle("Studio", "City Bike", 7);
  const thisDemo = {
    name: "mike",
    normalMethod() { return `일반 메서드의 this.name → ${this.name}`; },
    arrowDemo() {
      const arrow = () => this.name;
      return `화살표 함수가 바깥 this를 참조 → ${arrow()}`;
    },
  };

  return (
    <main className="js-lab-shell">
      <header className="js-lab-header">
        <Link className="back-home" href="/">← 실습 홈</Link>
        <span className="lesson-chip"><span className="status-dot" /> JAVASCRIPT 2–3</span>
        <h1>함수와 객체, 직접 실행하기</h1>
        <p>함수 호출부터 클래스 상속까지 작은 예제로 확인해요.</p>
      </header>

      <div className="js-lab-grid">
        <section className="js-lab-card">
          <p className="eyebrow muted">01 · FUNCTIONS</p>
          <h2>함수와 화살표 함수</h2>
          <p className="js-lab-description">함수 선언은 호출보다 아래에 있어도 동작합니다. 화살표 함수는 간결한 함수를 만들 때 유용해요.</p>
          <div className="code-sample"><code>{`function square(n) { return n * n; }
const cube = (n) => n * n * n;
(() => console.log('IIFE 실행'))();`}</code></div>
          <div className="result-row"><span>square(5)</span><strong>{(function square(n) { return n * n; })(5)}</strong></div>
          <div className="result-row"><span>cube(3)</span><strong>{((n) => n * n * n)(3)}</strong></div>
          <div className="result-row"><span>기본 매개변수</span><strong>{welcome()}</strong></div>
          <button className="primary-button js-action" type="button" onClick={() => setCallbackMessage("IIFE(즉시 실행 함수)가 한 번 실행됐어요.")}>IIFE 실행</button>
          {callbackMessage.includes("IIFE") && <p className="inline-result">{callbackMessage}</p>}
        </section>

        <section className="js-lab-card">
          <p className="eyebrow muted">02 · TIMERS</p>
          <h2>타이머 함수</h2>
          <p className="js-lab-description">`setTimeout`은 한 번, `setInterval`은 정해진 간격마다 콜백을 실행합니다.</p>
          <div className="timer-display"><span className="timer-icon">◷</span><span>{message}</span></div>
          <div className="button-row">
            <button className="primary-button" type="button" onClick={startTimeout}>3초 타이머 시작</button>
            <button className="secondary-button" type="button" onClick={() => { clearTimeout(timeoutRef.current); setMessage("타이머를 취소했어요."); }}>취소</button>
          </div>
          <div className="interval-box"><span>setInterval 횟수 <strong>{ticks}</strong></span><div className="button-row"><button className="secondary-button" type="button" onClick={startInterval} disabled={isRunning}>반복 시작</button><button className="secondary-button" type="button" onClick={stopInterval} disabled={!isRunning}>중지</button></div></div>
        </section>

        <section className="js-lab-card">
          <p className="eyebrow muted">03 · CALLBACKS</p>
          <h2>콜백 함수</h2>
          <p className="js-lab-description">함수를 다른 함수의 인자로 전달하면, 필요할 때 실행할 콜백이 됩니다.</p>
          <div className="callback-box"><div><small>작업 결과</small><strong>{callbackMessage}</strong></div><button className="primary-button" type="button" onClick={() => runTask(() => "콜백 함수가 작업을 마쳤어요!")}>작업 실행</button></div>
          <div className="code-sample"><code>{`runTask(() => '완료!');
setTimeout(callback, 3000);`}</code></div>
        </section>

        <section className="js-lab-card">
          <p className="eyebrow muted">04 · OBJECTS & THIS</p>
          <h2>객체, 프로토타입, this</h2>
          <p className="js-lab-description">메서드의 일반 함수 this는 호출한 객체를 가리키고, 화살표 함수는 바깥 this를 이어받습니다.</p>
          <div className="result-row"><span>객체 메서드</span><strong>{thisDemo.normalMethod()}</strong></div>
          <div className="result-row"><span>화살표 함수</span><strong>{thisDemo.arrowDemo()}</strong></div>
          <div className="result-row"><span>생성자 + prototype</span><strong>{person.greet()}</strong></div>
          <div className="code-sample"><code>{`function Person(name) { this.name = name; }
Person.prototype.greet = function () { ... }`}</code></div>
        </section>

        <section className="js-lab-card js-lab-wide">
          <p className="eyebrow muted">05 · CLASSES & INHERITANCE</p>
          <h2>클래스와 상속</h2>
          <p className="js-lab-description">자식 클래스는 `extends`로 상속하고, `super()`로 부모 생성자를 호출합니다.</p>
          <div className="vehicle-result"><span className="vehicle-icon">🚲</span><div><small>Vehicle → Bicycle</small><strong>{bicycle.describe()}</strong></div><span className="inheritance-tag">상속 완료</span></div>
          <div className="code-sample"><code>{`class Bicycle extends Vehicle {
  constructor(brand, type, gears) {
    super(brand, type);
    this.gears = gears;
  }
}`}</code></div>
        </section>
      </div>
    </main>
  );
}
