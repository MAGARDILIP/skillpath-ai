import { useState } from "react";
import AuthLayout from "../components/auth/AuthLayout";
import AuthFooter from "../components/auth/AuthFooter";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import useAuth from "../hooks/useAuth";

const INITIAL_STATE = { email: "", password: "" };

const Login = () => {
  const { login, loading } = useAuth();
  const [form, setForm] = useState(INITIAL_STATE);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    login(form);
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue your learning journey">
      <form onSubmit={handleSubmit} style={styles.form}>
        <Input
          label="Email address"
          type="email"
          name="email"
          placeholder="john@example.com"
          value={form.email}
          onChange={handleChange}
          required
        />
        <Input
          label="Password"
          type="password"
          name="password"
          placeholder="Your password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <Button type="submit" fullWidth disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </Button>
      </form>
      <AuthFooter
        text="Don't have an account?"
        linkLabel="Sign up"
        linkTo="/register"
      />
    </AuthLayout>
  );
};

const styles = {
  form: { display: "flex", flexDirection: "column", gap: "16px" },
};

export default Login;
