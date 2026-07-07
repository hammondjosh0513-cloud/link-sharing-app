import { useState, useEffect } from "react";
import { auth, db } from "../firebase";
import {
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import {
  doc,
  getDoc,
  setDoc,
} from "firebase/firestore";

import { useNavigate } from "react-router-dom";

import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";

import Navbar from "../components/Navbar";
import PhonePreview from "../components/PhonePreview";
import LinkCard from "../components/LinkCard";

function Dashboard() {
  const navigate = useNavigate();

  const [links, setLinks] = useState([]);
  const [profile, setProfile] = useState({
  firstName: "",
  lastName: "",
  email: "",
  photoURL: "",
});

  const [loading, setLoading] = useState(true);
useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (user) => {
    if (!user) {
      navigate("/");
      return;
    }

    try {
      // Load Links
      const linksRef = doc(db, "links", user.uid);
      const linksSnap = await getDoc(linksRef);

      if (linksSnap.exists()) {
        setLinks(linksSnap.data().links || []);
      } else {
        setLinks([]);
      }

      // Load Profile
      const profileRef = doc(db, "users", user.uid);
      const profileSnap = await getDoc(profileRef);

      if (profileSnap.exists()) {
        setProfile(profileSnap.data());
      } else {
        setProfile({
          firstName: "",
          lastName: "",
          email: user.email,
          photoURL: "",
        });
      }

    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  });

  return () => unsubscribe();
}, [navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  const addLink = () => {
    setLinks([
      ...links,
      {
        platform: "",
        url: "",
      },
    ]);
  };

  const updateLink = (
    index,
    field,
    value
  ) => {
    const updatedLinks = [...links];

    updatedLinks[index][field] = value;

    setLinks(updatedLinks);
  };

  const deleteLink = (index) => {
    const updatedLinks = links.filter(
      (_, i) => i !== index
    );

    setLinks(updatedLinks);
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(links);

    const [reordered] = items.splice(
      result.source.index,
      1
    );

    items.splice(
      result.destination.index,
      0,
      reordered
    );

    setLinks(items);
  };

  const validateLinks = () => {
  const patterns = {
    GitHub: /^https:\/\/(www\.)?github\.com\/.+/,
    LinkedIn: /^https:\/\/(www\.)?linkedin\.com\/.+/,
    YouTube: /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\/.+/,
    Facebook: /^https:\/\/(www\.)?facebook\.com\/.+/,
    Twitter: /^https:\/\/(www\.)?(twitter\.com|x\.com)\/.+/,
    GitLab: /^https:\/\/(www\.)?gitlab\.com\/.+/,
    Codewars: /^https:\/\/(www\.)?codewars\.com\/.+/,
    Hashnode: /^https:\/\/(www\.)?hashnode\.com\/.+/,
    "Frontend Mentor": /^https:\/\/(www\.)?frontendmentor\.io\/.+/,
    freeCodeCamp: /^https:\/\/(www\.)?freecodecamp\.org\/.+/,
    Twitch: /^https:\/\/(www\.)?twitch\.tv\/.+/,
  };

  for (const link of links) {
    if (!link.platform) {
      alert("Please select a platform.");
      return false;
    }

    if (!link.url.trim()) {
      alert(`Please enter a URL for ${link.platform}.`);
      return false;
    }

    const pattern = patterns[link.platform];

    if (pattern && !pattern.test(link.url)) {
      alert(`Please enter a valid ${link.platform} URL.`);
      return false;
    }
  }

  return true;
};

 const saveLinks = async () => {
  if (!validateLinks()) return;

  if (!auth.currentUser) return;

  try {
    await setDoc(
      doc(db, "links", auth.currentUser.uid),
      {
        links,
      }
    );

    alert("Links saved successfully!");
  } catch (error) {
    console.error(error);
  }
};

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
        Loading...
      </div>
    );
  }
    return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}

      <Navbar handleLogout={handleLogout} />

      {/* Main Content */}

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">

        {/* Phone Preview */}

      <PhonePreview
  links={links}
  profile={profile}
/>

        {/* Right Section */}

        <section className="lg:col-span-2 bg-white rounded-xl shadow-md p-8">

          <h1 className="text-3xl font-bold">
            Customize your links
          </h1>

          <p className="text-gray-500 mt-2 mb-8">
            Add, edit, remove and reorder your links.
          </p>

          {/* Add Button */}

          <button
            onClick={addLink}
            className="w-full border-2 border-purple-600 text-purple-600 py-3 rounded-lg hover:bg-purple-50 transition font-semibold"
          >
            + Add New Link
          </button>

          {/* Drag Area */}

          <DragDropContext onDragEnd={handleDragEnd}>

            <Droppable droppableId="links">

              {(provided) => (

                <div
                  className="mt-8 space-y-6"
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                >

                  {links.length === 0 ? (

                    <div className="bg-slate-100 rounded-xl p-10 text-center">

                      <h2 className="text-2xl font-bold mb-4">
                        Let's get you started
                      </h2>

                      <p className="text-gray-500">
                        Use the button above to add your first link.
                      </p>

                    </div>

                  ) : (

                    links.map((link, index) => (
                      <Draggable
                        key={`link-${index}`}
                        draggableId={`link-${index}`}
                        index={index}
                      >
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                          >
                            <LinkCard
                              index={index}
                              link={link}
                              updateLink={updateLink}
                              deleteLink={deleteLink}
                            />
                          </div>
                        )}
                      </Draggable>
                    ))

                  )}

                  {provided.placeholder}

                </div>

              )}

            </Droppable>

          </DragDropContext>
                    {/* Save Button */}

          <div className="border-t mt-10 pt-6 flex justify-end">

            <button
              onClick={saveLinks}
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Save
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;