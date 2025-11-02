import React, { useState, useEffect } from "react";
import { db } from "./firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";

const Profile = () => {
  const [profiles, setProfiles] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");

  // Fetch profiles from Firestore
  useEffect(() => {
    const fetchProfiles = async () => {
      const querySnapshot = await getDocs(collection(db, "profiles"));
      const profilesList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProfiles(profilesList);
    };
    fetchProfiles();
  }, []);

  // Add a new profile
  const handleAddProfile = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "profiles"), {
        name,
        email,
        bio,
      });
      alert("Profile added!");
      setName("");
      setEmail("");
      setBio("");
    } catch (error) {
      console.error("Error adding profile:", error);
    }
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>👤 User Profiles</h2>

      <form onSubmit={handleAddProfile} style={{ marginBottom: "30px" }}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        /><br /><br />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br /><br />
        <textarea
          placeholder="Bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          required
        /><br /><br />
        <button type="submit">Add Profile</button>
      </form>

      <h3>Existing Profiles:</h3>
      {profiles.map((profile) => (
        <div key={profile.id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
          <strong>{profile.name}</strong> <br />
          {profile.email} <br />
          {profile.bio}
        </div>
      ))}
    </div>
  );
};

export default Profile;
