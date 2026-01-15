import { useState } from "react";


import bar from "../assets/burger.jpeg";
import yt from "../assets/yt.jpeg";
import search from "../assets/search.jpeg";
import mic from "../assets/mic.jpeg";
import plus from "../assets/plus.jpeg";
import bell from "../assets/bell.jpeg";
import profileLogo from "../assets/logo.jpeg";

function Header({ handleResetVideo }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="h-16 flex items-center px-6 sticky top-0 z-50 bg-white shadow-md">
      
      {/* LEFT */}
      <div className="flex items-center gap-4 min-w-[180px]">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 rounded-full hover:bg-gray-100"
        >
          <img src={bar} alt="menu" className="h-6 w-6" />
        </button>

        <img
          src={yt}
          alt="YouTube"
          className="h-8 cursor-pointer"
          onClick={handleResetVideo}
        />
      </div>

      {/* CENTER */}
      <div className="flex flex-1 justify-center px-4">
        <div className="flex items-center w-full max-w-[600px] gap-2">
          <div className="flex flex-1">
            <input
              type="text"
              placeholder="Search"
              className="w-full border border-gray-300 rounded-l-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-red-500"
            />
            <button className="px-4 border border-l-0 border-gray-300 rounded-r-full hover:bg-gray-100">
              <img src={search} alt="search" className="h-5 w-5" />
            </button>
          </div>

          <button className="p-2 rounded-full hover:bg-gray-100">
            <img src={mic} alt="mic" className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* RIGHT */}
      <div className="relative flex items-center gap-3 min-w-[220px] justify-end">
        <button
          onClick={() => setCreateOpen(!createOpen)}
          className="flex items-center gap-1 px-3 py-1.5 rounded-full hover:bg-gray-100"
        >
          <img src={plus} alt="create" className="h-5 w-5" />
          <span className="text-sm font-medium">Create</span>
        </button>

        {createOpen && (
          <div className="absolute top-14 right-24 bg-white shadow-lg rounded-lg w-44">
            <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Upload video
            </p>
            <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Go live
            </p>
          </div>
        )}

        <button
          onClick={() => setNotifOpen(!notifOpen)}
          className="p-2 rounded-full hover:bg-gray-100"
        >
          <img src={bell} alt="notifications" className="h-6 w-6" />
        </button>

        {notifOpen && (
          <div className="absolute top-14 right-12 bg-white shadow-lg rounded-lg w-56 p-3">
            <p className="text-sm text-gray-500">No notifications</p>
          </div>
        )}

        {/* PROFILE */}
        <button
          onClick={() => setProfileOpen(!profileOpen)}
          className="h-8 w-8 rounded-full overflow-hidden"
        >
          <img
            src={profileLogo}
            alt="profile"
            className="h-full w-full object-cover"
          />
        </button>
      </div>
    </header>
  );
}

export default Header;
