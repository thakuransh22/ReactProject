import React from 'react';

const Homevideo = () => {
  return (
    <video
      className="w-full h-full object-cover"
      autoPlay
      loop
      muted
      playsInline
      src="/bgvideo.mp4"
    />
  );
};

export default Homevideo;
