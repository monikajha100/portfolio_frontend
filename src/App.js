import React from 'react';
import { BrowserRouter as Router,Route,Routes } from "react-router-dom";
import AdminProject from './portfolio/admin/AdminProject';
import Home from './components/Home';

 function App  ()  {
    return (
        <div>
          <Router>
            <Routes>
                <Route element={<AdminProject/>} path ="/admin"></Route>
                <Route element={<Home/>} path ="/"></Route>
            </Routes>
          </Router>
            
        </div>
    );
};





export default App;
