
import Dishes from './Dishes';
import Home from './Home';
import Home2 from './Home2';
import { Route, Routes, Navigate } from 'react-router-dom';
import Menu from './Menu'


import Nav from './Nav'

const App = () => {
  return (
    <div className='relative'>
      
      <Nav/>      
      <Routes>        
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<Home />} />
          <Route path="/home2" element={<Home2 />} />
          <Route path="/dishes" element={<Dishes />} />
          <Route path="/menu" element={<Menu />} />    
           
        
      </Routes>
    </div>
  );
};

export default App;