import Header from './Components/Header';
import Footer from './Components/Footer';
import About from './Components/About';
import "./App.css"
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
function App() {
  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path='/about' element={<About />} />
        </Routes>
        <Footer />
      </Router>



    </>
  );
}

export default App;
