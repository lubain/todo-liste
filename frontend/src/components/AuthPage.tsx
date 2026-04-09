import React, { useState } from 'react';
import { LoginDto, RegisterDto } from '../types/auth';

interface Props {
  onLogin: (dto: LoginDto) => Promise<void>;
  onRegister: (dto: RegisterDto) => Promise<void>;
}

export default function AuthPage({ onLogin, onRegister }: Props) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await onLogin({ email, password });
      } else {
        if (!name.trim()) { setError('Le nom est obligatoire'); setLoading(false); return; }
        await onRegister({ email, name, password });
      }
    } catch (err: any) {
      setError(err.message ?? 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setMode(m => m === 'login' ? 'register' : 'login');
    setError('');
    setEmail(''); setName(''); setPassword('');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="logo-icon">✓</div>
          <h1 className="auth-title">Taskflow</h1>
        </div>
        <p className="auth-subtitle">
          {mode === 'login' ? 'Connectez-vous pour accéder à vos tâches' : 'Créez votre compte gratuitement'}
        </p>

        <div className="auth-tabs">
          <button
            className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
            onClick={() => { setMode('login'); setError(''); }}
          >
            Connexion
          </button>
          <button
            className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
            onClick={() => { setMode('register'); setError(''); }}
          >
            Inscription
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div className="field">
              <label className="field-label">Nom complet</label>
              <input
                className="field-input"
                type="text"
                placeholder="Jean Dupont"
                value={name}
                onChange={e => setName(e.target.value)}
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
              onChange={e => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="field">
            <label className="field-label">Mot de passe</label>
            <input
              className="field-input"
              type="password"
              placeholder={mode === 'register' ? 'Minimum 6 caractères' : '••••••••'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading
              ? 'Chargement...'
              : mode === 'login' ? 'Se connecter' : 'Créer mon compte'}
          </button>
        </form>

        <p className="auth-switch">
          {mode === 'login' ? 'Pas encore de compte ?' : 'Déjà inscrit ?'}
          {' '}
          <button className="auth-switch-btn" onClick={switchMode}>
            {mode === 'login' ? 'S\'inscrire' : 'Se connecter'}
          </button>
        </p>
      </div>
    </div>
  );
}
