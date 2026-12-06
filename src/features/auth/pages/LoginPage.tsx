import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail } from "lucide-react";
import { TeaTimeLogo } from "../../../assets/TeaTimeLogo";
import { useAuthStore, DEMO_ADMIN_USER } from "../../../stores/useAuthStore";
import { loginSchema, type LoginFormData } from "../schemas/loginSchema";
import type { User } from "../../../types";
import { useErpStore } from "../../../stores/useErpStore";
import "./LoginPage.css";

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [formData, setFormData] = useState<LoginFormData>({
    email: "admin@teatimegroup.com",
    password: "Password@2026",
    rememberMe: true,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [recoveryOpen, setRecoveryOpen] = useState(false);

  const handleChange = <K extends keyof LoginFormData>(field: K, value: LoginFormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    const result = loginSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) fieldErrors[issue.path[0] as string] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    const erp = useErpStore.getState();
    const account = erp.users.find(user => user.email.toLowerCase() === result.data.email.toLowerCase());
    const role = account ? erp.roles.find(role => role.id === account.role) : undefined;
    if (account && (account.status !== 'ACTIVE' || !role?.active || !role.screenPaths.length)) {
      setErrors({ email: 'This account does not have active ERP access. Contact your administrator.' });
      return;
    }
    setErrors({});
    setIsLoading(true);
    setTimeout(() => {
      const employee = erp.employees.find(item => item.id === account?.employeeId);
      const user: User = account ? {
        id: account.id, name: employee?.name ?? account.name, email: account.email, role: account.role,
        department: employee?.role ?? role!.name, accessibleOutletIds: account.outletIds ?? [],
      } : { ...DEMO_ADMIN_USER, email: result.data.email };
      login(user);
      erp.setSelectedOutletId('ALL');
      navigate(role?.screenPaths[0] ?? "/dashboard");
    }, 450);
  };

  return (
    <main className="login-page">
      <div className="login-card">
        <section className="login-brand" aria-label="TeaTime Restaurant">
          <div className="login-brand-content">
            <TeaTimeLogo variant="restaurant" />
            <div className="login-brand-rule" aria-hidden="true" />
            <h1 className="login-headline">Operate Smarter,<br />Serve <span>Better</span></h1>
          </div>
        </section>
        <section className="login-panel" aria-labelledby="login-title">
          <svg className="login-waves" viewBox="0 0 640 180" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="login-wave-fill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fff8f4" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#fbd3ca" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            <path d="M0 148 C160 104 164 190 330 115 S534 8 640 22 V180 H0Z" fill="url(#login-wave-fill)" stroke="#fff" strokeWidth="2" />
            <path d="M70 180 C240 196 322 93 453 69 S580 74 640 97 V180Z" fill="url(#login-wave-fill)" stroke="#fff" strokeWidth="2" />
          </svg>
          <div className="login-form-content">
            <header className="login-form-heading">
              <h2 id="login-title">Sign In</h2>
              <p>Access your TeaTime restaurant system</p>
            </header>
            <form onSubmit={handleLoginSubmit} noValidate aria-busy={isLoading}>
              <div className="login-field">
                <label htmlFor="login-email">Email <span>*</span></label>
                <div className={`login-input-wrap${errors.email ? " has-error" : ""}`}>
                  <Mail size={21} aria-hidden="true" />
                  <input id="login-email" name="email" type="email" autoComplete="username" required
                    value={formData.email} onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="admin@teatimegroup.com" disabled={isLoading}
                    aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "login-email-error" : undefined} />
                </div>
                {errors.email && <p className="login-field-error" id="login-email-error" role="alert">{errors.email}</p>}
              </div>
              <div className="login-field">
                <label htmlFor="login-password">Password <span>*</span></label>
                <div className={`login-input-wrap${errors.password ? " has-error" : ""}`}>
                  <LockKeyhole size={21} aria-hidden="true" />
                  <input id="login-password" name="password" type={showPassword ? "text" : "password"}
                    autoComplete="current-password" required value={formData.password}
                    onChange={(e) => handleChange("password", e.target.value)} disabled={isLoading}
                    aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "login-password-error" : undefined} />
                  <button className="login-password-toggle" type="button" disabled={isLoading}
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}>
                    {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                  </button>
                </div>
                {errors.password && <p className="login-field-error" id="login-password-error" role="alert">{errors.password}</p>}
              </div>
              <div className="login-options">
                <label className="login-remember">
                  <input type="checkbox" name="rememberMe" checked={formData.rememberMe}
                    onChange={(e) => handleChange("rememberMe", e.target.checked)} disabled={isLoading} />
                  <span className="login-checkbox" aria-hidden="true"><Check size={17} strokeWidth={3} /></span>
                  <span>Remember me</span>
                </label>
                <button type="button" className="login-forgot" onClick={() => setRecoveryOpen((prev) => !prev)}
                  aria-expanded={recoveryOpen} aria-controls="login-recovery">Forgot password?</button>
              </div>
              {recoveryOpen && <p className="login-recovery" id="login-recovery" role="status">
                For password recovery, contact your IT team at <a href="mailto:it-support@teatimegroup.com">it-support@teatimegroup.com</a>.
              </p>}
              <button type="submit" className="login-submit" disabled={isLoading}>
                {isLoading ? <><LoaderCircle className="login-spinner" size={23} aria-hidden="true" /> Signing in…</> : <>Sign In <ArrowRight size={25} aria-hidden="true" /></>}
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
};
