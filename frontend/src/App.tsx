import React from "react";
import AuthPage from "./components/AuthPage";
import AppLoader from "./components/AppLoader";
import TodoPage from "./components/todos/TodoPage";
import { useAppSession } from "./hooks/useAppSession";
import "./App.css";

export default function App() {
  const { loading, isAuthenticated, userName, login, register, logout } =
    useAppSession();

  if (loading) {
    return <AppLoader />;
  }

  if (!isAuthenticated) {
    return <AuthPage onLogin={login} onRegister={register} />;
  }

  return <TodoPage onLogout={logout} userName={userName} />;
}
