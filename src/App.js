import logo from './logo.svg';
import './App.css';
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Converter from './components/Converter';
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap-icons/font/bootstrap-icons.css";
function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
         <Route path = "/" element = {<Converter/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
