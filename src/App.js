import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import EmployList from './EmployList';


function App() {
  return (
    <div className="App">
      <h1>Employee Management</h1>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<EmployList />}>
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );

}

export default App;
