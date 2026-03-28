import { useState } from "react";
import AuthLayout from "../components/auth/AuthLayout";
import AuthFooter from "../components/auth/AuthFooter";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import useAuth from "../hooks/useAuth";

const INITIAL_STATE = { name: "", email: "", password: "" };

const Register = () => {
  const { register, loading } = useAuth();
  const [form, setForm] = useState(INITIAL_STATE);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    register(form);
  };

  return (
    <AuthLayout title="Create your account" subtitle="Join SkillPath AI and start learning">
      <form onSubmit={handleSubmit} style={styles.form}>
        <Input
          label="Full name"
          name="name"
          placeholder="John Doe"
          value={form.name}
          onChange={handleChange}
          required
        />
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
          placeholder="Min 6 characters"
          value={form.password}
          onChange={handleChange}
          required
        />
        <Button type="submit" fullWidth disabled={loading}>
          {loading ? "Creating account..." : "Create Account"}
        </Button>
      </form>
      <AuthFooter
        text="Already have an account?"
        linkLabel="Sign in"
        linkTo="/login"
      />
    </AuthLayout>
  );
};

const styles = {
  form: { display: "flex", flexDirection: "column", gap: "16px" },
};

export default Register;