import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaYoutube,
  FaTwitter,
  FaTwitch,
  FaGitlab,
} from "react-icons/fa";

import {
  SiFrontendmentor,
  SiCodewars,
  SiHashnode,
  SiFreecodecamp,
} from "react-icons/si";

function LinkCard({
  index,
  link,
  updateLink,
  deleteLink,
}) {
  const platformIcons = {
  GitHub: <FaGithub />,
  "Frontend Mentor": <SiFrontendmentor />,
  LinkedIn: <FaLinkedin />,
  Twitter: <FaTwitter />,
  Facebook: <FaFacebook />,
  YouTube: <FaYoutube />,
  Twitch: <FaTwitch />,
  GitLab: <FaGitlab />,
  Codewars: <SiCodewars />,
  freeCodeCamp: <SiFreecodecamp />,
  Hashnode: <SiHashnode />,
};
  return (
    <div className="bg-slate-100 rounded-xl p-6">

      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <div className="flex items-center gap-3">

          <span className="text-gray-500 text-xl cursor-move">
            ☰
          </span>

          <div className="flex items-center gap-2">
  {platformIcons[link.platform] && (
    <span className="text-gray-600 text-lg">
      {platformIcons[link.platform]}
    </span>
  )}

  <h2 className="font-bold text-lg text-gray-700">
    Link #{index + 1}
  </h2>
</div>

        </div>

        <button
          onClick={() => deleteLink(index)}
          className="text-red-500 hover:text-red-700 font-medium"
        >
          Remove
        </button>

      </div>

      {/* Platform */}

      <div className="mb-5">

        <label className="block text-sm font-semibold mb-2">
          Platform
        </label>

        <select
          value={link.platform}
          onChange={(e) =>
            updateLink(index, "platform", e.target.value)
          }
          className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none"
        >
          <option value="">Choose Platform</option>

          <option value="GitHub">GitHub</option>
          <option value="Frontend Mentor">Frontend Mentor</option>
          <option value="LinkedIn">LinkedIn</option>
          <option value="Twitter">Twitter</option>
          <option value="Facebook">Facebook</option>
          <option value="YouTube">YouTube</option>
          <option value="Twitch">Twitch</option>
          <option value="GitLab">GitLab</option>
          <option value="Codewars">Codewars</option>
          <option value="freeCodeCamp">freeCodeCamp</option>
          <option value="Hashnode">Hashnode</option>

        </select>

      </div>

      {/* URL */}

      <div>

        <label className="block text-sm font-semibold mb-2">
          Link
        </label>

        <input
          type="text"
          placeholder="https://..."
          value={link.url}
          onChange={(e) =>
            updateLink(index, "url", e.target.value)
          }
          className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none"
        />

      </div>

    </div>
  );
}

export default LinkCard;