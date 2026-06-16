import { useState, useCallback, useEffect, useRef } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import styles from "./App.module.css";
import AppName from "./AppName.jsx";

function App() {
  const [length, setLength] = useState(8);
  const [numAllowed, setNumAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm";
    if (numAllowed) str += "1234567890";
    if (charAllowed) str += "[]{}()+-/*~!@#$%";

    for (let i = 0; i < length; ++i) {
      let index = Math.floor(Math.random() * str.length);
      pass += str[index];
    }

    setPassword(pass);
  }, [length, numAllowed, charAllowed, setPassword]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numAllowed, charAllowed]);

  const passRef = useRef(null);

  const copyText = useCallback(() => {
    passRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);

  return (
    <>
      <div className={styles.div}>
        <center className={styles.first}>
          <AppName></AppName>
          <input type="text" value={password} ref={passRef} />
          <button onClick={copyText}>Copy</button>
          <div>
            <input
              type="range"
              min={6}
              max={100}
              onChange={(e) => setLength(e.target.value)}
              readOnly
            />
            <label className={styles.label}>Length:{length}</label>
            <input
              type="checkbox"
              value={numAllowed}
              onClick={() => {
                setNumAllowed(!numAllowed);
              }}
            />
            <label htmlFor="">Numbers</label>
            <input
              type="checkbox"
              value={charAllowed}
              onClick={() => {
                setNumAllowed(!charAllowed);
              }}
            />
            <label htmlFor="">SpecialChar</label>
          </div>
        </center>
      </div>
    </>
  );
}

export default App;
