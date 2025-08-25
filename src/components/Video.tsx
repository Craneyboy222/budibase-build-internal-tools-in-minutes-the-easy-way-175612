import React, { useRef } from 'react';
import 'tailwindcss/tailwind.css';

interface VideoProps {
  src: string;
  controls?: boolean;
  className?: string;
}

const Video: React.FC<VideoProps> = ({ src, controls = true, className }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <video
      ref={videoRef}
      src={src}
      controls={controls}
      className={className}
      aria-label="video content"
    />
  );
};

export default Video;
