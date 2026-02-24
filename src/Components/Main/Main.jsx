import React, { useContext, useState } from "react";
import "./Main.css";
import { assets } from "../../assets/assets";
import { Context } from "../../Context/Context";

const Main = () => {

  const {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    setInput,
    input
  } = useContext(Context);

  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`main ${darkMode ? "dark" : ""}`}>

      {/* NAVBAR */}
      <div className="nav">
        <p className="logo">Gemini</p>

        <div className="nav-right">
          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>

          <img src={assets.user_icon} alt="User" />
        </div>
      </div>

      <div className="main-container">

        {!showResult ? (
          <>
            <div className="greet">
              <p><span>Hello, Gnan.</span></p>
              <p>How can I help you today?</p>
            </div>

            <div className="cards">

              <div className="card" onClick={() => setInput("Suggest beautiful places to see on an upcoming road trip")}>
                <p>Suggest beautiful places to see on an upcoming road trip</p>
                <img src={assets.compass_icon} alt="" />
              </div>

              <div className="card" onClick={() => setInput("Briefly summarize this concept: urban planning")}>
                <p>Briefly summarize this concept: urban planning</p>
                <img src={assets.bulb_icon} alt="" />
              </div>

              <div className="card" onClick={() => setInput("Brainstorm team bonding activities for our work retreat")}>
                <p>Brainstorm team bonding activities for our work retreat</p>
                <img src={assets.message_icon} alt="" />
              </div>

              <div className="card" onClick={() => setInput("Improve the readability of the following code")}>
                <p>Improve the readability of the following code</p>
                <img src={assets.code_icon} alt="" />
              </div>

            </div>
          </>
        ) : (

          <div className="result">

            <div className="result-title">
              <img src={assets.user_icon} alt="" />
              <p>{recentPrompt}</p>
            </div>

            <div className="result-data">
              <img src={assets.gemini_icon} alt="" />

              {loading ? (
                <div className="loader">
                  <hr />
                  <hr />
                  <hr />
                </div>
              ) : (
                <p dangerouslySetInnerHTML={{ __html: resultData }} />
              )}

            </div>

          </div>
        )}

        {/* INPUT AREA */}
        <div className="main-bottom">

          <div className="search-box">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter a prompt here..."
              onKeyDown={(e) => {
                if (e.key === "Enter") onSent(input);
              }}
            />

            <div className="actions">
              <img src={assets.gallery_icon} alt="" />
              <img src={assets.mic_icon} alt="" />

              {input && (
                <img
                  src={assets.send_icon}
                  alt="send"
                  onClick={() => onSent(input)}
                />
              )}
            </div>
          </div>

          <p className="bottom-info">
            Gemini may display inaccurate info, including about people, so double-check its responses.
          </p>

        </div>

      </div>
    </div>
  );
};

export default Main;