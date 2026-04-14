import React, { useState, useEffect } from "react";
import "./styles.css";

export default function App() {
  const [text, setText] = useState("");

  useEffect(() => {
    const data = localStorage.getItem("textData");
    if (data) setText(data);
  }, []);

  const handleSave = () => {
    localStorage.setItem("textData", text);
  };

  const handleLoad = () => {
    const data = localStorage.getItem("textData");
    if (data) setText(data);
  };

  return (
    <div className="container">
      <h2>Text Editor</h2>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here..."
      />

      <div className="btns">
        <button onClick={handleSave}>Save</button>
        <button onClick={handleLoad}>Load</button>
      </div>
    </div>
  );
}
