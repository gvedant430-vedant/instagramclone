import { useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import IconButton from "./IconButton";
import VideoPlayer from "./VideoPlayer";
import EmptyState from "./EmptyState";

function MediaCarousel({
  items = [],
  aspectRatio = "1 / 1",
}) {
  const [index, setIndex] = useState(0);

  if (items.length === 0) {
    return <EmptyState title="No media available" />;
  }

  const currentIndex = Math.min(index, items.length - 1);
  const currentItem = items[currentIndex];

  function previousSlide() {
    setIndex(Math.max(currentIndex - 1, 0));
  }

  function nextSlide() {
    setIndex(
      Math.min(currentIndex + 1, items.length - 1)
    );
  }

  return (
    <section
      className="ig-carousel"
      aria-label="Post media"
      aria-roledescription="carousel"
    >
      <div
        className="ig-carousel-media"
        style={{ aspectRatio }}
      >
        {currentItem.type === "video" ? (
          <VideoPlayer
            key={currentItem.id || currentItem.src}
            src={currentItem.src}
            poster={currentItem.poster}
            label={currentItem.alt || "Post video"}
          />
        ) : (
          <img
            src={currentItem.src}
            alt={currentItem.alt || `Post image ${currentIndex + 1}`}
          />
        )}

        {currentIndex > 0 && (
          <div className="ig-carousel-prev">
            <IconButton
              label="Previous image"
              onClick={previousSlide}
            >
              <FiChevronLeft />
            </IconButton>
          </div>
        )}

        {currentIndex < items.length - 1 && (
          <div className="ig-carousel-next">
            <IconButton
              label="Next image"
              onClick={nextSlide}
            >
              <FiChevronRight />
            </IconButton>
          </div>
        )}
      </div>

      {items.length > 1 && (
        <div className="ig-carousel-dots">
          {items.map((item, itemIndex) => (
            <button
              key={item.id || itemIndex}
              type="button"
              aria-label={`Go to slide ${itemIndex + 1}`}
              aria-current={currentIndex === itemIndex ? "true" : undefined}
              className={`ig-carousel-dot ${currentIndex === itemIndex ? "active" : ""}`}
              onClick={() => setIndex(itemIndex)}
            />
          ))}
        </div>
      )}

      <span className="visually-hidden" aria-live="polite">
        Slide {currentIndex + 1} of {items.length}
      </span>
    </section>
  );
}

export default MediaCarousel;