import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import About from './components/MainAbout';
import Home from './components/HomePage';
import Work from './components/Work';
import Book from './components/Book';
import { ThemeProvider } from "./components/ThemeContext";

function App() {
  return (
    <Router>
      <ThemeProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/MainAbout" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/book" element={<Book />} />
        </Routes>
      </ThemeProvider>
    </Router>
  );
}

export default App;
