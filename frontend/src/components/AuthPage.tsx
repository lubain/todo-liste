import { LoginDto, RegisterDto } from "../types/auth";
import { useAuthForm } from "../hooks/useAuthForm";

interface Props {
  onLogin: (dto: LoginDto) => Promise<void>;
  onRegister: (dto: RegisterDto) => Promise<void>;
}

export default function AuthPage({ onLogin, onRegister }: Props) {
  const {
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
  } = useAuthForm({ onLogin, onRegister });

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="logo-icon">✓</div>
          <h1 className="auth-title">Taskflow</h1>
        </div>
        <p className="auth-subtitle">
          {mode === "login"
            ? "Connectez-vous pour acceder a vos taches"
            : "Creez votre compte gratuitement"}
        </p>

        <div className="auth-tabs">
          <button
            className={`auth-tab ${mode === "login" ? "active" : ""}`}
            onClick={setLoginMode}
            type="button"
          >
            Connexion
          </button>
          <button
            className={`auth-tab ${mode === "register" ? "active" : ""}`}
            onClick={setRegisterMode}
            type="button"
          >
            Inscription
          </button>
        </div>

        <form className="auth-form" onSubmit={submit}>
          {mode === "register" && (
            <div className="field">
              <label className="field-label">Nom complet</label>
              <input
                className="field-input"
                type="text"
                placeholder="Jean Dupont"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
              />
            </div>
          )}

          <div className="field">
            <label className="field-label">Email</label>
            <input
              className="field-input"
              type="email"
              placeholder="vous@exemple.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="field">
            <label className="field-label">Mot de passe</label>
            <input
              className="field-input"
              type="password"
              placeholder={
                mode === "register" ? "Minimum 6 caracteres" : "••••••••"
              }
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading
              ? "Chargement..."
              : mode === "login"
              ? "Se connecter"
              : "Creer mon compte"}
          </button>
        </form>

        <p className="auth-switch">
          {mode === "login" ? "Pas encore de compte ?" : "Deja inscrit ?"}{" "}
          <button
            className="auth-switch-btn"
            onClick={toggleMode}
            type="button"
          >
            {mode === "login" ? "S'inscrire" : "Se connecter"}
          </button>
        </p>
      </div>
    </div>
  );
}
