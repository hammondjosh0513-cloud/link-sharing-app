import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { Link } from "react-router-dom";

import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaYoutube,
  FaTwitter,
  FaTwitch,
  FaGitlab,
  FaArrowRight,
} from "react-icons/fa";

import {
  SiFrontendmentor,
  SiCodewars,
  SiHashnode,
  SiFreecodecamp,
} from "react-icons/si";

function Preview() {
  const [profile, setProfile] = useState(null);
  const [links, setLinks] = useState([]);

  const platformStyles = {
    GitHub: {
      color: "bg-black hover:bg-gray-800",
      icon: <FaGithub />,
    },
    LinkedIn: {
      color: "bg-blue-700 hover:bg-blue-800",
      icon: <FaLinkedin />,
    },
    Facebook: {
      color: "bg-blue-600 hover:bg-blue-700",
      icon: <FaFacebook />,
    },
    YouTube: {
      color: "bg-red-600 hover:bg-red-700",
      icon: <FaYoutube />,
    },
    Twitter: {
      color: "bg-sky-500 hover:bg-sky-600",
      icon: <FaTwitter />,
    },
    Twitch: {
      color: "bg-purple-700 hover:bg-purple-800",
      icon: <FaTwitch />,
    },
    GitLab: {
      color: "bg-orange-600 hover:bg-orange-700",
      icon: <FaGitlab />,
    },
    Codewars: {
      color: "bg-red-900 hover:bg-red-950",
      icon: <SiCodewars />,
    },
    Hashnode: {
      color: "bg-blue-500 hover:bg-blue-600",
      icon: <SiHashnode />,
    },
    "Frontend Mentor": {
      color: "bg-slate-700 hover:bg-slate-800",
      icon: <SiFrontendmentor />,
    },
    freeCodeCamp: {
      color: "bg-green-700 hover:bg-green-800",
      icon: <SiFreecodecamp />,
    },
  };

  useEffect(() => {
    const loadData = async () => {
      if (!auth.currentUser) return;

      const uid = auth.currentUser.uid;

      const profileSnap = await getDoc(doc(db, "users", uid));

      if (profileSnap.exists()) {
        setProfile(profileSnap.data());
      }

      const linksSnap = await getDoc(doc(db, "links", uid));

      if (linksSnap.exists()) {
        setLinks(linksSnap.data().links || []);
      }
    };

    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-5">
          <Link
            to="/dashboard"
            className="border border-purple-600 text-purple-600 px-5 py-2 rounded-lg hover:bg-purple-50"
          >
            Back to Editor
          </Link>

          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert("Link copied!");
            }}
            className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700"
          >
            Share Link
          </button>
        </div>
      </header>

      <div className="flex justify-center mt-12">
        <div className="bg-white shadow-lg rounded-[40px] border-[10px] border-black w-[340px] min-h-[650px] p-8">

          <div className="flex flex-col items-center">
            {profile?.photoURL ? (
              <img
                src={profile.photoURL}
                alt="Profile"
                className="w-28 h-28 rounded-full object-cover"
              />
            ) : (
              <div className="w-28 h-28 rounded-full bg-slate-300"></div>
            )}

            <h1 className="text-2xl font-bold mt-5">
              {profile?.firstName} {profile?.lastName}
            </h1>

            <p className="text-gray-500 mt-2">
              {profile?.email}
            </p>
          </div>

          <div className="mt-10 space-y-4">
            {links.map((link, index) => {
              const platform =
                platformStyles[link.platform] || {
                  color: "bg-purple-600 hover:bg-purple-700",
                  icon: null,
                };

              return (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`${platform.color} text-white rounded-lg px-4 py-3 flex items-center justify-between transition`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">
                      {platform.icon}
                    </span>

                    <span className="font-semibold">
                      {link.platform}
                    </span>
                  </div>

                  <FaArrowRight />
                </a>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
}

export default Preview;