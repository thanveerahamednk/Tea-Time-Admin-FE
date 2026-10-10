import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
  Alert,
  InputAdornment,
  IconButton,
  CircularProgress,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { TeaTimeLogo } from "../../../assets/TeaTimeLogo";
import { useAuthStore, DEMO_ADMIN_USER } from "../../../stores/useAuthStore";
import { loginSchema, LoginFormData } from "../schemas/loginSchema";
import type { User } from "../../../types";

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
  const [authError, setAuthError] = useState<string | null>(null);

  const handleChange = (field: keyof LoginFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    // Zod validation
    const result = loginSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          fieldErrors[issue.path[0] as string] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const user: User = {
        ...DEMO_ADMIN_USER,
        email: formData.email,
      };
      login(user);
      navigate("/dashboard");
    }, 450);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#0B0F19",
        backgroundImage:
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(220, 38, 38, 0.15), transparent 70%)",
        p: { xs: 2, sm: 4 },
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 980,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          borderRadius: 3,
          overflow: "hidden",
          boxShadow:
            "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.08)",
          bgcolor: "#0F172A",
        }}
      >
        {/* Left Side: Brand Heritage & Official Logo */}
        <Box
          sx={{
            p: { xs: 4, sm: 6 },
            bgcolor: "#05070B",
            borderRight: "1px solid rgba(255, 255, 255, 0.07)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            textAlign: "center",
            position: "relative",
          }}
        >
          {/* Subtle glow background */}
          <Box
            sx={{
              position: "absolute",
              top: "20%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 240,
              height: 240,
              bgcolor: "rgba(234, 88, 12, 0.12)",
              filter: "blur(70px)",
              borderRadius: "50%",
              pointerEvents: "none",
            }}
          />

          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <TeaTimeLogo variant="full" size="medium" />

            <Typography
              variant="body2"
              sx={{
                color: "#94A3B8",
                mt: 1.5,
                maxWidth: 340,
                fontSize: "0.875rem",
                lineHeight: 1.6,
              }}
            >
              Connecting 40+ outlets, central commissaries, and live kitchen
              streams across Oman.
            </Typography>
          </Box>

          {/* Network Footprint Highlights */}
          <Box
            sx={{
              width: "100%",
              mt: 4,
              pt: 3,
              borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 1.5,
            }}
          >
            <Box>
              <Typography
                sx={{
                  color: "#F8FAFC",
                  fontWeight: 700,
                  fontSize: "1.25rem",
                  fontFamily: "monospace",
                }}
              >
                42
              </Typography>
              <Typography
                sx={{ color: "#64748B", fontSize: "0.75rem", fontWeight: 500 }}
              >
                Active Outlets
              </Typography>
            </Box>
            <Box>
              <Typography
                sx={{
                  color: "#F8FAFC",
                  fontWeight: 700,
                  fontSize: "1.25rem",
                  fontFamily: "monospace",
                }}
              >
                38.4k
              </Typography>
              <Typography
                sx={{ color: "#64748B", fontSize: "0.75rem", fontWeight: 500 }}
              >
                Daily Teas Brewed
              </Typography>
            </Box>
            <Box>
              <Typography
                sx={{
                  color: "#F8FAFC",
                  fontWeight: 700,
                  fontSize: "1.25rem",
                  fontFamily: "monospace",
                }}
              >
                99.8%
              </Typography>
              <Typography
                sx={{ color: "#64748B", fontSize: "0.75rem", fontWeight: 500 }}
              >
                POS Uptime
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Right Side: Clean Authentication Form */}
        <Box
          sx={{
            p: { xs: 4, sm: 6 },
            bgcolor: "#FFFFFF",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Box sx={{ mb: 3.5 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: "#0F172A",
                letterSpacing: "-0.02em",
                mb: 0.75,
              }}
            >
              Sign In
            </Typography>
          </Box>

          {authError && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {authError}
            </Alert>
          )}

          <form onSubmit={handleLoginSubmit} noValidate>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
              <TextField
                label="Email"
                variant="outlined"
                fullWidth
                size="small"
                required={true}
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                error={Boolean(errors.email)}
                helperText={errors.email}
                placeholder="admin@teatimegroup.com"
                disabled={isLoading}
              />

              <TextField
                label="Password"
                type={showPassword ? "text" : "password"}
                variant="outlined"
                fullWidth
                size="small"
                required={true}
                value={formData.password}
                onChange={(e) => handleChange("password", e.target.value)}
                error={Boolean(errors.password)}
                helperText={errors.password}
                disabled={isLoading}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                          size="small"
                        >
                          {showPassword ? (
                            <VisibilityOff fontSize="small" />
                          ) : (
                            <Visibility fontSize="small" />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  mt: -0.5,
                }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={formData.rememberMe}
                      onChange={(e) =>
                        handleChange("rememberMe", e.target.checked)
                      }
                      size="small"
                      sx={{
                        color: "#DC2626",
                        "&.Mui-checked": { color: "#DC2626" },
                      }}
                    />
                  }
                  label={
                    <Typography
                      variant="body2"
                      sx={{ color: "#475569", fontSize: "0.8125rem" }}
                    >
                      Remember me
                    </Typography>
                  }
                />
                <Button
                  variant="text"
                  size="small"
                  sx={{
                    color: "#64748B",
                    fontSize: "0.8125rem",
                    p: 0,
                    minWidth: 0,
                  }}
                  onClick={() =>
                    alert(
                      "For password recovery, please contact ERP Security Operations at it-support@teatimegroup.com",
                    )
                  }
                >
                  Forgot password?
                </Button>
              </Box>

              <Button
                type="submit"
                variant="contained"
                fullWidth
                disabled={isLoading}
                sx={{
                  bgcolor: "#DC2626",
                  color: "#FFFFFF",
                  py: 1.35,
                  fontSize: "0.9375rem",
                  fontWeight: 700,
                  mt: 1,
                  "&:hover": {
                    bgcolor: "#B91C1C",
                  },
                }}
              >
                {isLoading ? (
                  <CircularProgress size={22} color="inherit" />
                ) : (
                  "Sign In"
                )}
              </Button>
            </Box>
          </form>
        </Box>
      </Box>
    </Box>
  );
};
