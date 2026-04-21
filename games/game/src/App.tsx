import { BrowserRouter, Routes, Route } from "react-router-dom";
import GamesHub from "./components/GamesHub";
import SnakePreview from "./games/snake/SnakePreview";
import SnakeGame from "./games/snake/SnakeGame";
import PaperioPreview from "./games/paperio/PaperioPreview";
import PaperioGame from "./games/paperio/PaperioGame";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GamesHub />} />
        <Route path="/snake" element={<SnakePreview />} />
        <Route path="/snake/play" element={<SnakeGame />} />
        <Route path="/paperio" element={<PaperioPreview />} />
        <Route path="/paperio/play" element={<PaperioGame />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
