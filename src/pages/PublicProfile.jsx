import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  getDocs,
  doc,
  getDoc,
} from "firebase/firestore";
import { useParams } from "react-router-dom";

function PublicProfile() {
  const { username } = useParams();

  const [profile, setProfile] = useState(null);
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);

  const platformColors = {
    GitHub: "bg-black hover:bg-gray-800",
    LinkedIn: "bg-blue-700 hover:bg-blue-800",
    Facebook: "bg-blue-600 hover:bg-blue-700",
    YouTube: "bg-red-600 hover:bg-red-700",
    Twitter: "bg-sky-500 hover:bg-sky-600",
    GitLab: "bg-orange-600 hover:bg-orange-700",
    Codewars: "bg-red-900 hover:bg-red-950",
    Hashnode: "bg-blue-500 hover:bg-blue-600",
    "Frontend Mentor": "bg-slate-700 hover:bg-slate-800",
    freeCodeCamp: "bg-green-700 hover:bg-green-800",
    Twitch: "bg-purple-700 hover:bg-purple-800",
  };

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const usersSnapshot = await getDocs(collection(db, "users"));

        let foundUser = null;
        let uid = "";

        usersSnapshot.forEach((document) => {
          const data = document.data();

          if (
            data.username &&
            data.username.toLowerCase() === username.toLowerCase()
          ) {
            foundUser = data;
            uid = document.id;
          }
        });

        if (!foundUser) {
          setLoading(false);
          return;
        }

        setProfile(foundUser);

        const linksSnap = await getDoc(doc(db, "links", uid));

        if (linksSnap.exists()) {
          setLinks(linksSnap.data().links || []);
        }

        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };

    loadProfile();
  }, [username]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
        Loading...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
        User not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-6">

      <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-md">

        <div className="flex flex-col items-center">

          {profile.photoURL ? (
            <img
              src={profile.photoURL}
              alt="Profile"
              className="w-28 h-28 rounded-full object-cover"
            />
          ) : (
            <div className="w-28 h-28 rounded-full bg-slate-300"></div>
          )}

          <h1 className="text-3xl font-bold mt-5">
            {profile.firstName} {profile.lastName}
          </h1>

          <p className="text-gray-500 mt-2">
            {profile.email}
          </p>

        </div>

        <div className="mt-10 space-y-4">

          {links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className={`block text-center py-3 rounded-lg text-white font-semibold transition ${
                platformColors[link.platform] ||
                "bg-purple-600 hover:bg-purple-700"
              }`}
            >
              {link.platform}
            </a>
          ))}

        </div>

      </div>

    </div>
  );
}

export default PublicProfile;