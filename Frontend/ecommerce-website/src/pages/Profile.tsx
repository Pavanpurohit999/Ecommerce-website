import { useState } from "react";
import { useAuthStore } from "@/store/authStore";
import {
  updateUserDetails,
  updateAvatar,
  updateCoverImage,
  changePassword,
} from "@/services/auth.api";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const Profile = () => {
  const user = useAuthStore((s) => s.user);
  const loadUser = useAuthStore((s) => s.loadUser);

  const [fullName, setFullName] = useState(user?.fullName || "");
  const [email, setEmail] = useState(user?.email || "");

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  if (!user) {
    return (
      <Container className="py-10">
        <h2 className="text-2xl font-bold">
          Please login to see your profile.
        </h2>
      </Container>
    );
  }

  // Update basic info
  const handleUpdateDetails = async () => {
    try {
      await updateUserDetails({ fullName, email });
      await loadUser();
      alert("Profile updated successfully!");
    } catch (error: any) {
      alert(error.response?.data?.message || "Failed to update profile");
    }
  };

  // Update avatar
  const handleAvatarUpdate = async () => {
    if (!avatarFile) return alert("Select an avatar file first");

    try {
      const form = new FormData();
      form.append("avatar", avatarFile);
      await updateAvatar(form);
      await loadUser();
      alert("Avatar updated!");
    } catch (error: any) {
      alert(error.response?.data?.message || "Failed to update avatar");
    }
  };

  // Update cover image
  const handleCoverUpdate = async () => {
    if (!coverFile) return alert("Select a cover image first");

    try {
      const form = new FormData();
      form.append("coverImage", coverFile);
      await updateCoverImage(form);
      await loadUser();
      alert("Cover image updated!");
    } catch (error: any) {
      alert(error.response?.data?.message || "Failed to update cover image");
    }
  };

  // Change password
  const handlePasswordChange = async () => {
    try {
      await changePassword({ oldpassword: oldPassword, newPassword });
      alert("Password changed successfully!");
      setOldPassword("");
      setNewPassword("");
    } catch (error: any) {
      alert(error.response?.data?.message || "Password change failed");
    }
  };

  return (
    <Container className="py-10 space-y-10">
      <h1 className="text-3xl font-bold">My Profile</h1>

      {/* Cover Image */}
      <div className="relative w-full h-48 bg-muted rounded-lg overflow-hidden">
        {user.coverImage && (
          <img src={user.coverImage} className="w-full h-full object-cover" />
        )}
      </div>

      {/* Avatar + Basic Info */}
      <div className="flex items-center space-x-6">
        <Avatar className="h-24 w-24">
          <AvatarImage src={user.avatar} alt={user.fullName} />
          <AvatarFallback>{user.fullName.charAt(0)}</AvatarFallback>
        </Avatar>

        <div>
          <h2 className="text-2xl font-semibold">{user.fullName}</h2>
          <p className="text-muted-foreground">{user.email}</p>
        </div>
      </div>

      <hr />

      {/* Update Details */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Update Profile Details</h2>

        <Input
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Full Name"
        />
        <Input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />

        <Button onClick={handleUpdateDetails}>Save Changes</Button>
      </div>

      <hr />

      {/* Avatar Update */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Update Avatar</h2>

        <Input
          type="file"
          accept="image/*"
          onChange={(e) => setAvatarFile(e.target.files?.[0] || null)}
        />

        <Button onClick={handleAvatarUpdate}>Update Avatar</Button>
      </div>

      <hr />

      {/* Cover Image Update */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Update Cover Image</h2>

        <Input
          type="file"
          accept="image/*"
          onChange={(e) => setCoverFile(e.target.files?.[0] || null)}
        />

        <Button onClick={handleCoverUpdate}>Update Cover Image</Button>
      </div>

      <hr />

      {/* Change Password */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Change Password</h2>

        <Input
          type="password"
          placeholder="Old Password"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
        />
        <Input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <Button onClick={handlePasswordChange}>Change Password</Button>
      </div>
    </Container>
  );
};

export default Profile;
