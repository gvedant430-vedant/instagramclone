function VideoPlayer({
  src,
  poster,
  autoPlay = false,
  muted = false,
  loop = false,
  controls = true,
  label = "Video player",
  captionsSrc,
}) {
  if (!src) {
    return (
      <div className="ig-video-placeholder">
        No video available
      </div>
    );
  }

  return (
    <video
      className="ig-video"
      src={src}
      poster={poster}
      autoPlay={autoPlay}
      muted={muted}
      loop={loop}
      controls={controls}
      playsInline
      preload="metadata"
      aria-label={label}
    >
      {captionsSrc && (
        <track
          kind="captions"
          src={captionsSrc}
          srcLang="en"
          label="English"
        />
      )}

      Your browser does not support video playback.
    </video>
  );
}

export default VideoPlayer;