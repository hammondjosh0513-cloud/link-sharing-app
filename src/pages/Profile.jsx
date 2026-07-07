import { useState, useEffect } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Link } from "react-router-dom";
import axios from "axios";

function Profile() {
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    photoURL: "",
  });

  const [image, setImage] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      if (!auth.currentUser) return;

      const uid = auth.currentUser.uid;

      const docRef = doc(db, "users", uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setProfile(docSnap.data());
      } else {
        setProfile({
          firstName: "",
          lastName: "",
          username: "",
          email: auth.currentUser.email,
          photoURL: "",
        });
      }
    };

    loadProfile();
  }, []);

  const uploadImage = async () => {
    if (!image) return profile.photoURL || "";

    setUploading(true);

    const formData = new FormData();
    formData.append("file", image);
    formData.append("upload_preset", "ml_default");

    try {
      const response = await axios.post(
        "https://api.cloudinary.com/v1_1/u9jvn8a1/image/upload",
        formData
      );

      setUploading(false);

      return response.data.secure_url;
    } catch (error) {
      console.error(error);
      setUploading(false);
      alert("Image upload failed.");
      return profile.photoURL || "";
    }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const saveProfile = async () => {
    if (!profile.firstName.trim()) {
      alert("First name is required.");
      return;
    }

    if (!profile.lastName.trim()) {
      alert("Last name is required.");
      return;
    }

    if (!profile.username.trim()) {
      alert("Username is required.");
      return;
    }

    let imageUrl = profile.photoURL;

    if (image) {
      imageUrl = await uploadImage();
    }

    const updatedProfile = {
      ...profile,
      photoURL: imageUrl,
    };

    await setDoc(
      doc(db, "users", auth.currentUser.uid),
      updatedProfile
    );

    setProfile(updatedProfile);
    setImage(null);

    alert("Profile saved successfully!");
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-5">

          <h1 className="text-3xl font-bold text-purple-600">
            DevLinks
          </h1>

          <Link
            to="/dashboard"
            className="border border-purple-600 text-purple-600 px-5 py-2 rounded-lg hover:bg-purple-50 transition"
          >
            Back
          </Link>

        </div>
      </header>

      <main className="max-w-5xl mx-auto mt-10">
        <div className="bg-white rounded-xl shadow-md p-8">

          <h1 className="text-3xl font-bold mb-2">
            Profile Details
          </h1>

          <p className="text-gray-500 mb-10">
            Add your details to create a personal touch to your profile.
          </p>

          <div className="bg-slate-100 rounded-xl p-6 flex justify-between items-center mb-8">

            <div className="flex items-center gap-5">

              {image ? (
                <img
                  src={URL.createObjectURL(image)}
                  alt="Profile"
                  className="w-24 h-24 rounded-full object-cover"
                />
              ) : profile.photoURL ? (
                <img
                  src={profile.photoURL}
                  alt="Profile"
                  className="w-24 h-24 rounded-full object-cover"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-slate-300 flex items-center justify-center text-gray-500">
                  No Image
                </div>
              )}

              <div>
                <h3 className="font-semibold">
                  Profile Picture
                </h3>

                <p className="text-sm text-gray-500">
                  PNG, JPG or JPEG
                </p>
              </div>

            </div>

            <div>

              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                className="block mb-3"
              />

              {uploading && (
                <p className="text-purple-600 text-sm">
                  Uploading...
                </p>
              )}

            </div>

          </div>
                    {/* First Name */}

          <div className="mb-6">

            <label className="block mb-2 font-medium">
              First Name
            </label>

            <input
              type="text"
              name="firstName"
              value={profile.firstName}
              onChange={handleChange}
              placeholder="John"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none"
            />

          </div>

          {/* Last Name */}

          <div className="mb-6">

            <label className="block mb-2 font-medium">
              Last Name
            </label>

            <input
              type="text"
              name="lastName"
              value={profile.lastName}
              onChange={handleChange}
              placeholder="Doe"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none"
            />

          </div>

          {/* Username */}

          <div className="mb-6">

            <label className="block mb-2 font-medium">
              Username
            </label>

            <input
              type="text"
              name="username"
              value={profile.username}
              onChange={handleChange}
              placeholder="joshua"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none"
            />

            <p className="text-sm text-gray-500 mt-2">
              This will be used for your public profile link.
            </p>

          </div>

          {/* Email */}

          <div className="mb-10">

            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              value={profile.email}
              readOnly
              className="w-full border rounded-lg p-3 bg-slate-100"
            />

          </div>

          {/* Save */}

          <div className="flex justify-end">

            <button
              onClick={saveProfile}
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg transition"
            >
              Save
            </button>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Profile;