import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./Pages/Landing";
import Mentorship from "./Pages/Mentorship"; 
import Learning from "./Pages/Learning";
import Marketplace from "./Pages/Marketplace";
import Community from "./Pages/Community";
import Signup from "./Pages/Sign up";
import Entrepreneur from"./Pages/Entrepreneur";
import Mentor from "./Pages/Mentor";
import Buyer from "./Pages/Buyer";
import Login from "./Pages/Login";
import Profile from "./Pages/Profile";
import ForgotPassword from './Pages/ForgotPassword';
import ProtectedRoute from './Components/ProtectedRoute';
import UsersList from "./Pages/UsersList";
import "./App.css";


function App() {
  return (
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/Mentorship" element={<Mentorship />} />
        <Route path="/Learning" element={<Learning />} />
        <Route path="/Marketplace" element={<Marketplace />} />
        <Route path="/Community" element={<Community />} /> 
        <Route path="/Sign up"  element={<Signup/>}/>
        <Route path="/Entrepreneur" element={<Entrepreneur/>}/>
        <Route path="/Mentor" element={<Mentor/>}/>
        <Route path="/Buyer" element={<Buyer/>}/>
        <Route path="/Login" element={<Login/>}/>
        <Route path="/Profile" element={<Profile/>}/>
        <Route path="/ForgotPassword" element={<ForgotPassword/>}/>
        <Route path="/UsersList" element={<UsersList/>}/>
          <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } 
        />
      </Routes>
  );
}

export default App;
