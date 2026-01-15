import { useState } from "react";
import Header from "./components/Header";
import VideoPlayer from "./components/VideoPlayer";
import "./App.css";

function App() {
  const defaultVideo = {
    id: "ruzjdJ4vhWE",
    title: "Welcome to the Hello Kitty and Friends YouTube Channel",
    channel: "LADYLYN MANINANG",
    views: "2M views",
    time: "1 month ago",
    thumbnail: "https://img.youtube.com/vi/ruzjdJ4vhWE/hqdefault.jpg",
  };

  const [currentVideo, setCurrentVideo] = useState(defaultVideo);
  const [loading, setLoading] = useState(false);

  // 🔴 THIS RUNS WHEN YOU CLICK THE YOUTUBE LOGO
  const handleResetVideo = () => {
    setLoading(true);

    // optional: scroll to top like YouTube
    window.scrollTo({ top: 0, behavior: "smooth" });

    setTimeout(() => {
      setCurrentVideo(defaultVideo);
      setLoading(false);
    }, 500);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header handleResetVideo={handleResetVideo} />

      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="text-white text-lg font-semibold">
            Loading...
          </div>
        </div>
      )}

      <VideoPlayer
        currentVideo={currentVideo}
        setCurrentVideo={setCurrentVideo}
      />
    </div>
  );
}

export default App;
