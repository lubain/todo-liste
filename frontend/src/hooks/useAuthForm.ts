import { FormEvent, useState } from "react";
import { LoginDto, RegisterDto } from "../types/auth";

interface UseAuthFormParams {
  onLogin: (dto: LoginDto) => Promise<void>;
  onRegister: (dto: RegisterDto) => Promise<void>;
}

type AuthMode = "login" | "register";

export function useAuthForm({ onLogin, onRegister }: UseAuthFormParams) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const resetFields = () => {
    setError("");
    setEmail("");
    setName("");
    setPassword("");
  };

  const setLoginMode = () => {
    setMode("login");
    setError("");
  };

  const setRegisterMode = () => {
    setMode("register");
    setError("");
  };

  const toggleMode = () => {
    setMode((currentMode) => (currentMode === "login" ? "register" : "login"));
    resetFields();
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "login") {
        await onLogin({ email, password });
        return;
      }

      if (!name.trim()) {
        setError("Le nom est obligatoire");
        return;
      }

      await onRegister({ email, name: name.trim(), password });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Une erreur est survenue";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return {
    mode,
    email,
    name,
    password,
    error,
    loading,
    setEmail,
    setName,
    setPassword,
    submit,
    setLoginMode,
    setRegisterMode,
    toggleMode,
  };
}
