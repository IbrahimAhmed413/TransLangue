import Header from './Components/Header';
import Footer from './Components/Footer';
import About from './Components/About';
import Home from './Components/Home';
import BogPage from './Components/BogPage';
import "./App.css"
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Research from './Components/Research';
function App() {
  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/research' element={<Research />} />
          <Route path='/bog' element={<BogPage />} />

        </Routes>
        <Footer />
      </Router>



    </>
  );
}

export default App;
