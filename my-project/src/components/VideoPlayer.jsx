function VideoPlayer({ currentVideo, setCurrentVideo }) {
  const relatedVideos = [
  {
  key: 1,
  title: "Kuromi and My Melody Anniversary Compilation",
  channel: "LADYLYN MANINANG",
  views: "2.1M views",
  time: "5 months ago",
  videoId: "YutA_T_iBzs",
  thumbnail: "https://img.youtube.com/vi/YutA_T_iBzs/hqdefault.jpg"
  },

  {
  key: 2,
  title: "Hello Kitty and Friends Movie Mania Compilation", 
  channel: "LADYLYN MANINANG",    
  views: "636k views",              
  time: "3 Months ago",        
  videoId: "fZHwKZjs3Sc",
  thumbnail: "https://img.youtube.com/vi/fZHwKZjs3Sc/hqdefault.jpg",
  },

{
  key: 3,
  title: "Hello Kitty's Summer Camp Adventure | Hello Kitty and Friends Supercute Adventures ",
  channel: "LADYLYN MANINANG",    
  views: "3M views",             
  time: "1 year ago",       
  videoId: "BNeQ_X4-cWg",
  thumbnail: "https://img.youtube.com/vi/BNeQ_X4-cWg/hqdefault.jpg",
  },
  {
  key: 4,
  title: "Hello Kitty's Holiday Kindness Parade | Hello Kitty and Friends Supercute Adventures",
  channel: "LADYLYN MANINANG",
  views: "1M views",
  time: "10 months ago",
  videoId: "wQDQG680YMA",
  thumbnail: "https://img.youtube.com/vi/wQDQG680YMA/hqdefault.jpg",
  },
  {
    key: 5,
    title: "Kuromi, What's in your bag? | Hello Kitty and Friends Supercute Adventures",
    channel: "LADYLYN MANINANG",
    views: "10M views",
    time: "8 months ago",
    videoId: "TosH-RhBqpw",
    thumbnail: "https://img.youtube.com/vi/TosH-RhBqpw/hqdefault.jpg",
  },
  {
    key: 6,
    title: "CINNAMOROLL Animation",
    channel: "LADYLYN MANINANG",
    views: "11M views",
    time: "7 months ago",
    videoId: "PS1rKbZiL2w",
    thumbnail: "https://img.youtube.com/vi/PS1rKbZiL2w/hqdefault.jpg",
  },
  {
  key: 7,
  title: "HELLO KITTY FRENDS MATCH",
  channel: "LADYLYN MANINANG",
  views: "1.5M views",
  time: "2 months ago",
  videoId: "aaOeBfQs7pw",
  thumbnail: "https://img.youtube.com/vi/aaOeBfQs7pw/hqdefault.jpg",
  }
,
{
  key: 8,
  title: "Kuromi's Conspiracy Cruise (Part 1) | Hello Kitty and Friends Supercute Adventures",
  channel: "LADYLYN MANINANG",
  views: "900K views",
  time: "1 month ago",
  videoId: "hqkgk2fWDt4",
  thumbnail: "https://img.youtube.com/vi/hqkgk2fWDt4/hqdefault.jpg",
}
,
{
  key: 9,
  title: "Cinnamorollin’ with the Crew | Hello Kitty and Friends Supercute Adventures",
  channel: "LADYLYN MANINANG",
  views: "59M views",
  time: "13 years ago",
  videoId: "grGLcJQS4C4",
  thumbnail: "https://img.youtube.com/vi/grGLcJQS4C4/hqdefault.jpg",
},
  ];

  return (
    <div className="flex gap-6 px-6 py-4 bg-gray-50">
      {/* LEFT */}
      <div className="flex-1 flex flex-col gap-4">
        <div className="w-full aspect-video bg-black rounded-xl overflow-hidden">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${currentVideo.id}`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <h1 className="text-xl font-semibold">{currentVideo.title}</h1>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-400" />
            <div>
              <p className="text-sm font-semibold">{currentVideo.channel}</p>
              <p className="text-xs text-gray-500">69K subscribers</p>
            </div>
            <button className="ml-4 bg-red-600 text-white text-sm font-semibold px-4 py-2 rounded-full">
              Subscribe
            </button>
          </div>

          <div className="flex gap-2">
            <div className="bg-gray-200 px-4 py-2 rounded-full text-sm">👍 69M</div>
            <div className="bg-gray-200 px-4 py-2 rounded-full text-sm">Share</div>
            <div className="bg-gray-200 px-4 py-2 rounded-full text-sm">Download</div>
          </div>
        </div>

        <p className="text-sm text-gray-500">
          {currentVideo.views} • {currentVideo.time}
        </p>
      </div>

      {/* RIGHT */}
      <div className="w-[360px] flex flex-col gap-3">
        {relatedVideos.map((video) => (
          <div
            key={video.id}
            className="flex gap-3 cursor-pointer"
            onClick={() =>
              setCurrentVideo({
                id: video.videoId,
                title: video.title,
                channel: video.channel,
                views: video.views,
                time: video.time,
                thumbnail: video.thumbnail,
              })
            }
          >
            <img
              className="w-40 aspect-video rounded-lg object-cover"
              src={video.thumbnail}
              alt={video.title}
            />
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold line-clamp-2">
                {video.title}
              </p>
              <p className="text-xs text-gray-500">{video.channel}</p>
              <p className="text-xs text-gray-500">
                {video.views} • {video.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default VideoPlayer;