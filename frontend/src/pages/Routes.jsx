import React from "react";
import { Routes, Route } from "react-router";

import LoginPage from "./LoginPage";
import SignUpPage from "./SignUpPage";
import ChatPage from "./ChatPage";

const RoutesLogic = () => (
  <Routes>
    <Route path="/" element={<ChatPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/signup" element={<SignUpPage />} />
  </Routes>
);

export default RoutesLogic;
