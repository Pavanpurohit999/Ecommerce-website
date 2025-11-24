// src/pages/Login.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Login = () => {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await login({
        email: emailOrUsername,
        username: emailOrUsername,
        password,
      });
      navigate("/");
    } catch (err: any) {
      alert(err.response?.data?.message ?? "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto py-20 space-y-6">
      <h1 className="text-3xl font-bold">Login</h1>

      <form onSubmit={handleLogin} className="space-y-4">
        <Input
          placeholder="Email or Username"
          value={emailOrUsername}
          onChange={(e) => setEmailOrUsername(e.target.value)}
        />
        <Input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button type="submit" className="w-full">
          Login
        </Button>
      </form>
    </div>
  );
};

export default Login;
