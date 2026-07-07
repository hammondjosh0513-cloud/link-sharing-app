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

function PhonePreview({ links, profile }) {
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
    "Frontend Mentor": {
      color: "bg-slate-700 hover:bg-slate-800",
      icon: <SiFrontendmentor />,
    },
    Codewars: {
      color: "bg-red-800 hover:bg-red-900",
      icon: <SiCodewars />,
    },
    Hashnode: {
      color: "bg-blue-500 hover:bg-blue-600",
      icon: <SiHashnode />,
    },
    freeCodeCamp: {
      color: "bg-green-700 hover:bg-green-800",
      icon: <SiFreecodecamp />,
    },
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex justify-center">
      <div className="w-60 h-[500px] border-[8px] border-black rounded-[40px] flex flex-col items-center pt-10 overflow-y-auto">

        {/* Profile Picture */}

        {profile?.photoURL ? (
          <img
            src={profile.photoURL}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-slate-300"></div>
        )}

        {/* Name */}

        <h2 className="mt-6 font-bold text-xl text-center">
          {profile?.firstName || "Your"} {profile?.lastName || "Name"}
        </h2>

        {/* Email */}

        <p className="text-gray-500 text-sm mt-2 mb-8 text-center">
          {profile?.email || "you@example.com"}
        </p>

        {/* Links */}

        <div className="w-full px-5 space-y-3">

          {links.length === 0 ? (

            <div className="text-center text-gray-400 text-sm mt-10">
              No links added
            </div>

          ) : (

            links.map((link, index) => {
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
                  rel="noopener noreferrer"
                  className={`${platform.color} text-white rounded-lg px-4 py-3 flex items-center justify-between transition`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">
                      {platform.icon}
                    </span>

                    <span className="font-medium">
                      {link.platform}
                    </span>
                  </div>

                  <FaArrowRight className="text-sm" />
                </a>
              );
            })

          )}

        </div>

      </div>
    </div>
  );
}

export default PhonePreview;