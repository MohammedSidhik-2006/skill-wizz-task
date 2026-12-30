"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

export default function AboutVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      await video.play();
      setIsPlaying(true);
    } catch {
      // If autoplay/play is blocked, native controls let the user start it
      setIsPlaying(true);
    }
  };

  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#041a4a] shadow-xl">
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        playsInline
        preload="metadata"
        controls={isPlaying}
        onPlay={() => setIsPlaying(true)}
        onEnded={() => setIsPlaying(false)}
      >
        <source src="/images/aboutpage/about_video.mp4#t=0.5" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {!isPlaying && (
        <button
          type="button"
          onClick={handlePlayClick}
          aria-label="Play SkillKwiz introduction video"
          className="group absolute inset-0 flex flex-col items-center justify-center bg-[#041a4a]/25 hover:bg-[#041a4a]/35 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f6c648]"
        >
          <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#00418d] group-hover:bg-[#f73e5d] flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-105">
            <Play className="w-7 h-7 sm:w-9 sm:h-9 text-white fill-white ml-1" />
          </span>
        </button>
      )}
    </div>
  );
}
