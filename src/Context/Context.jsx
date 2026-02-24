import { createContext, useState } from "react";
import Gemini from "./Gemini";

export const Context = createContext();

const ContextProvider = ({ children }) => {

  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  // typing animation
  const delayPara = (index, nextWord) => {
    setTimeout(() => {
      setResultData(prev => prev + nextWord);
    }, 75 * index);
  };

  // NEW CHAT
  const newChat = () => {
    setLoading(false);
    setShowResult(false);
    setResultData("");
  };

  // SEND PROMPT
  const onSent = async (prompt) => {

    setResultData("");
    setLoading(true);
    setShowResult(true);

    const userPrompt = prompt ?? input;

//     // store prompt in sidebar list
//     if (!prompt) {
//       setPrevPrompts(prev => [...prev, input]);
//     }

//     setRecentPrompt(userPrompt);

//     try {
//       const response = await Gemini(userPrompt);

//       // bold format
//       let responseArray = response.split("**");
//       let newResponse = "";

//       for (let i = 0; i < responseArray.length; i++) {
//         newResponse += i % 2 === 1
//           ? `<b>${responseArray[i]}</b>`
//           : responseArray[i];
//       }

//       // new line format
//       let formattedResponse = newResponse.split("*").join("<br>");

//       // typing animation
//       formattedResponse.split(" ").forEach((word, i) => {
//         delayPara(i, word + " ");
//       });

//     } catch (error) {
//       console.error("Gemini error:", error);
//       setResultData("Error getting response. Please try again.");
//     }

//     setLoading(false);
//     setInput("");
//   };
 setPrevPrompts(prev => [...prev, userPrompt]);

  setRecentPrompt(userPrompt);

  try {
    const response = await Gemini(userPrompt);

    let responseArray = response.split("**");
    let newResponse = "";

    for (let i = 0; i < responseArray.length; i++) {
      newResponse += i % 2 === 1
        ? `<b>${responseArray[i]}</b>`
        : responseArray[i];
    }

    let formattedResponse = newResponse.split("*").join("<br>");

    formattedResponse.split(" ").forEach((word, i) => {
      delayPara(i, word + " ");
    });

  } catch (error) {
    console.error("Gemini error:", error);
    setResultData("Error getting response.");
  }

  setLoading(false);
  setInput("");
};
  const value = {
    input,
    setInput,
    recentPrompt,
    setRecentPrompt,
    prevPrompts,
    setPrevPrompts,
    showResult,
    loading,
    resultData,
    onSent,
    newChat
  };

  return (
    <Context.Provider value={value}>
      {children}
    </Context.Provider>
  );
};

export default ContextProvider;