// src/pages/Register.tsx
import { useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Register = () => {
  const register = useAuthStore((s) => s.register);
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatar, setAvatar] = useState<File | null>(null);
  const [coverImage, setCoverImage] = useState<File | undefined>();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!avatar) {
      alert("Please select an avatar image");
      return;
    }

    try {
      await register({
        fullName,
        username,
        email,
        password,
        avatar,
        coverImage,
      });
      navigate("/");
    } catch (err: any) {
      alert(err.response?.data?.message ?? "Register failed");
    }
  };

  return (
    <div className="max-w-md mx-auto py-20 space-y-6">
      <h1 className="text-3xl font-bold">Register</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <Input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <Input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* REAL INPUTS for file upload */}
        <input
          type="file"
          name="avatar"
          accept="image/*"
          required
          onChange={(e) => setAvatar(e.target.files?.[0] ?? null)}
        />

        <input
          type="file"
          name="coverImage"
          accept="image/*"
          onChange={(e) => setCoverImage(e.target.files?.[0])}
        />

        <Button type="submit" className="w-full">
          Register
        </Button>
      </form>
    </div>
  );
};

export default Register;
