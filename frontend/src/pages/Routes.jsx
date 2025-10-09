import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router";

import LoadingSpinner from "../components/LoaderSpinner";
import LoginPage from "./LoginPage";
import SignUpPage from "./SignUpPage";
import ChatPage from "./ChatPage";

import { useAuthStore } from "../stores/AuthStore";
const RoutesLogic = () => {
  const { authUser, checkUser, isCheckingAuth } = useAuthStore();
  useEffect(() => {
    checkUser();
  }, []);

  console.log("authUser", authUser);
  console.log("isChecking", isCheckingAuth);
  if (isCheckingAuth) return <LoadingSpinner />;
  return (
    <Routes>
      <Route
        path="/"
        element={authUser ? <ChatPage /> : <Navigate to="/login" />}
      />
      <Route
        path="/login"
        element={!authUser ? <LoginPage /> : <Navigate to={"/"} />}
      />
      <Route
        path="/signup"
        element={!authUser ? <SignUpPage /> : <Navigate to={"/"} />}
      />
    </Routes>
  );
};

export default RoutesLogic;
