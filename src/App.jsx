import { useState } from "react";
import Login from "./pages/Login";
import Form from "./pages/Form";
import Result from "./pages/Result";
import Roadmap from "./pages/Roadmap";
 
function App() {
  const [screen, setScreen] = useState(1);
  const [careerData, setCareerData] = useState([]);
 
  return (
    <div className="app-shell">
      {screen === 1 && <Login next={() => setScreen(2)} />}
      {screen === 2 && (
        <Form
          next={() => setScreen(3)}
          setCareerData={setCareerData}
        />
      )}
      {screen === 3 && (
        <Result
          next={() => setScreen(4)}
          careerData={careerData}
          restart={() => setScreen(1)}
        />
      )}
      {screen === 4 && (
        <Roadmap
          careerData={careerData}
          restart={() => { localStorage.clear(); setScreen(1); }}
        />
      )}
    </div>
  );
}
 
export default App;