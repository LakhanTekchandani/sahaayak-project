import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./Pages/Landing";
import Mentorship from "./Pages/Mentorship"; 
import Learning from "./Pages/Learning";
import Marketplace from "./Pages/Marketplace";
import Community from "./Pages/Community";
import Signup from "./Pages/Signup";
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
  <Route path="/mentorship" element={<Mentorship />} />
  <Route path="/learning" element={<Learning />} />
  <Route path="/marketplace" element={<Marketplace />} />
  <Route path="/community" element={<Community />} /> 
  <Route path="/signup"  element={<Signup/>}/>
  <Route path="/entrepreneur" element={<Entrepreneur/>}/>
  <Route path="/mentor" element={<Mentor/>}/>
  <Route path="/buyer" element={<Buyer/>}/>
  <Route path="/login" element={<Login/>}/>
  <Route path="/profile" element={<Profile/>}/>
  <Route path="/forgotpassword" element={<ForgotPassword/>}/>
  <Route path="/userslist" element={<UsersList/>}/>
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
