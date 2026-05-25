import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import LoginForm from './components/Login'; 
import ProtectedRoute from './protectedRoute';
import './App.css';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<ProtectedRoute>
          <Home/>
        </ProtectedRoute>} />
        <Route path='/login' element={<LoginForm/>}/>
      </Routes>
    </BrowserRouter>
  );
};

export default App;