
import { useEffect, useState } from "react";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user, setUser } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/profile");
        const profile = response.data.user || response.data;

        setName(profile.name || "");
        setEmail(profile.email || "");
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const updateProfile = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      setSaving(true);

      const response = await API.put("/profile", {
        name,
        email
      });

      const updatedUser = response.data.user || response.data;

      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));

      setMessage("Profile updated successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const updatePassword = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      setChangingPassword(true);

      await API.put("/profile/password", {
        currentPassword,
        newPassword
      });

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setMessage("Password changed successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to change password.");
    } finally {
      setChangingPassword(false);
    }
  };

  if (loading) {
    return (
      <main className="main-content">
        <p className="muted">Loading your profile...</p>
      </main>
    );
  }

  return (
    <main className="main-content">
      <p className="eyebrow">MY WORKSPACE / ACCOUNT</p>
      <h1 className="page-title">Profile</h1>
      <p className="muted">Manage your personal information and security.</p>

      {error && <div className="error-message">{error}</div>}
      {message && <div className="success-message">{message}</div>}

      <section className="profile-section">
        <div className="profile-card">
          <div className="profile-card-heading">
            <div className="profile-avatar-large">
              {name ? name.charAt(0).toUpperCase() : "U"}
            </div>
            <div>
              <h2>{name}</h2>
              <p className="muted">{email}</p>
            </div>
          </div>

          <div className="profile-divider" />

          <h2>Personal information</h2>
          <p className="muted">Update your account details.</p>

          <form onSubmit={updateProfile} className="profile-form">
            <label htmlFor="profile-name">Full name</label>
            <input
              id="profile-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label htmlFor="profile-email">Email address</label>
            <input
              id="profile-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button
              className="primary-button"
              type="submit"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save changes"}
            </button>
          </form>
        </div>

        <div className="profile-card">
          <h2>Change password</h2>
          <p className="muted">Choose a strong password for your account.</p>

          <form onSubmit={updatePassword} className="profile-form">
            <label htmlFor="current-password">Current password</label>
            <input
              id="current-password"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
            />

            <label htmlFor="new-password">New password</label>
            <input
              id="new-password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />

            <label htmlFor="confirm-password">Confirm new password</label>
            <input
              id="confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <button
              className="primary-button"
              type="submit"
              disabled={changingPassword}
            >
              {changingPassword ? "Updating..." : "Change password"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Profile;
