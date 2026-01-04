import React, { useState } from 'react';
import './App.css';

function App() {
  const [forgiven, setForgiven] = useState(false);

  const handleForgiveness = () => {
    setForgiven(true);
  };

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <span className="heart">🧡</span>
          <h1>i am so sorry🧡</h1>
        </div>

        <div className="letter-body">
          <p>dear alyyyy,</p>
          
          <p>
            naiintindihan ko kung bakit galit o disappointed ka sa akin ngayon,, nagsisisi ako na, nasaktan o na-offend kita, kahit sabihin mo na okay lang sayo, still saakin hindi okay yonn, kahit mag reason ako or kahit idefend ko, kasi alam ko nasaktan kitaaa.. nakikita ko kung gaano ka nasaktan sa ginawa ko kanina sayo i can see it thru you,  kahit hindi kita nakikita nafefeel ko,, next time i will watch my words na lang and sorry talaga..
          </p>

          <p>
            alyyyy, you mean a lot to me, and our relationship is something i value 
            so so deeply, konting tiis na lang uuwi na kami and babawi ako sayo ha
            wag kana ma dissapoint saakin pls☹☹ and sana you forgive me on what ive
            done.. 
          </p>

          <p>with love and care🧡💐</p>
          <p className="signature">-lley</p>
        </div>

        <div className="actions">
          {!forgiven ? (
            <button className="forgive-btn" onClick={handleForgiveness}>
              I Forgive You
            </button>
          ) : (
            <div className="success-message">
              <h2>Thank you. It means the world to me! 🌹🧡</h2>
              <p>Let's talk soon? or tomorrow😊</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;