import ContextProvider from "./Context/Context.jsx"
import Sidebar from "./Components/Sidebar/Sidebar";
import Main from "./Components/Main/Main"

function App() {
  return (
    <ContextProvider>
      <Sidebar />
      <Main />
     
    </ContextProvider>
  )
}

export default App