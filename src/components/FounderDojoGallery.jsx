"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const bannerPhoto = {
  src: "/images/founder-dojo/team-1.jpg",
  alt: "Esme Vera and fellow Founder Dojo Imo participants standing in front of the bootcamp banner",
  caption: "Team at Founder Dojo Imo Bootcamp, Owerri",
  objectPosition: "center 35%",
};

// Add up to 4 mentor entries here; the grid adapts automatically.
const mentorPhotos = [
  {
    src: "/images/founder-dojo/mentor-1.jpg",
    name: "Bob",
    role: "Founder Dojo Mentor",
    alt: "Esme Vera smiling outdoors with Founder Dojo mentor Bob",
    objectPosition: "center 20%",
  },
  {
    src: "/images/founder-dojo/mentor-2.jpg",
    name: "Steve & Collin",
    role: "Founder Dojo Mentors",
    alt: "Esme Vera standing indoors with Founder Dojo mentors Steve and Collin",
    objectPosition: "center 18%",
  },
];

const momentPhotos = [
  {
    src: "/images/founder-dojo/team-2.jpg",
    alt: "Founder Dojo Imo participants seated indoors with a mentor during a workshop session",
    caption: "Workshop roundtable session",
    objectPosition: "center 28%",
  },
  {
    src: "/images/founder-dojo/moment-1.jpg",
    alt: "Esme Vera and Founder Dojo teammates waving outdoors in numbered bootcamp t-shirts",
    caption: "Between sessions outdoors",
    objectPosition: "center 35%",
  },
  {
    src: "/images/founder-dojo/moment-2.jpg",
    alt: "Esme Vera seated in an auditorium row with fellow participants at the SkillUp Imo Summit",
    caption: "SkillUp Imo Summit",
    objectPosition: "center 24%",
  },
];

const allGalleryPhotos = [
  bannerPhoto,
  ...mentorPhotos.map((mentor) => ({
    ...mentor,
    caption: `With ${mentor.name}, ${mentor.role}`,
  })),
  ...momentPhotos,
];

/**
 * Interactive Founder Dojo gallery featuring a team banner, scalable mentor
 * cards (2-4), a mobile-swipeable moments strip, and a tap-to-enlarge viewer.
 */
export default function FounderDojoGallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % allGalleryPhotos.length);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => (prev - 1 + allGalleryPhotos.length) % allGalleryPhotos.length
        );
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? allGalleryPhotos[activeIndex] : null;

  return (
    <div className="dojo-gallery">
      {/* Top: wide team banner */}
      <figure className="dojo-banner-card">
        <button
          type="button"
          className="dojo-photo-trigger dojo-banner-frame"
          onClick={() => setActiveIndex(0)}
          aria-label={`Enlarge photo: ${bannerPhoto.caption}`}
        >
          <Image
            src={bannerPhoto.src}
            alt={bannerPhoto.alt}
            fill
            loading="lazy"
            sizes="(max-width: 760px) 92vw, 1240px"
            style={{ objectFit: "cover", objectPosition: bannerPhoto.objectPosition }}
          />
          <span className="dojo-zoom-hint" aria-hidden="true">
            Tap to enlarge
          </span>
        </button>
        <figcaption className="dojo-caption">{bannerPhoto.caption}</figcaption>
      </figure>

      {/* Middle: scalable mentor row (supports 2 to 4 mentors cleanly) */}
      <div className="dojo-block">
        <p className="eyebrow dojo-sub-eyebrow">Mentorship &amp; guidance</p>
        <div
          className="dojo-mentors-grid"
          data-count={Math.min(mentorPhotos.length, 4)}
        >
          {mentorPhotos.map((mentor, idx) => {
            const galleryIndex = 1 + idx;
            const caption = `With ${mentor.name}, ${mentor.role}`;
            return (
              <figure className="dojo-mentor-card" key={mentor.src}>
                <button
                  type="button"
                  className="dojo-photo-trigger dojo-mentor-frame"
                  onClick={() => setActiveIndex(galleryIndex)}
                  aria-label={`Enlarge photo: ${caption}`}
                >
                  <Image
                    src={mentor.src}
                    alt={mentor.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 92vw, (max-width: 760px) 46vw, 600px"
                    style={{
                      objectFit: "cover",
                      objectPosition: mentor.objectPosition,
                    }}
                  />
                </button>
                <figcaption className="dojo-mentor-caption">
                  With <strong>{mentor.name}</strong>,{" "}
                  <span>{mentor.role}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Bottom: moments strip (3-up on desktop, swipeable on mobile) */}
      <div className="dojo-block">
        <div className="dojo-moments-header">
          <p className="eyebrow dojo-sub-eyebrow">Moments</p>
          <span className="dojo-swipe-hint">Swipe to explore →</span>
        </div>
        <div
          className="dojo-moments-strip"
          role="region"
          aria-label="Founder Dojo moments"
        >
          {momentPhotos.map((moment, idx) => {
            const galleryIndex = 1 + mentorPhotos.length + idx;
            return (
              <figure className="dojo-moment-card" key={moment.src}>
                <button
                  type="button"
                  className="dojo-photo-trigger dojo-moment-frame"
                  onClick={() => setActiveIndex(galleryIndex)}
                  aria-label={`Enlarge photo: ${moment.caption}`}
                >
                  <Image
                    src={moment.src}
                    alt={moment.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 760px) 84vw, 410px"
                    style={{
                      objectFit: "cover",
                      objectPosition: moment.objectPosition,
                    }}
                  />
                </button>
                <figcaption className="dojo-caption">{moment.caption}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightweight tap-to-enlarge modal */}
      {activePhoto && (
        <div
          className="dojo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="dojo-lightbox-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="dojo-lightbox-bar">
              <span className="dojo-lightbox-count">
                {activeIndex + 1} / {allGalleryPhotos.length}
              </span>
              <button
                type="button"
                className="dojo-lightbox-close"
                onClick={() => setActiveIndex(null)}
                aria-label="Close enlarged image"
              >
                Close ✕
              </button>
            </div>
            <div className="dojo-lightbox-stage">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(max-width: 760px) 94vw, 82vw"
                style={{ objectFit: "contain" }}
              />
            </div>
            <div className="dojo-lightbox-footer">
              <p>{activePhoto.caption}</p>
              <div className="dojo-lightbox-nav">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + allGalleryPhotos.length) %
                        allGalleryPhotos.length
                    )
                  }
                  aria-label="Previous photo"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % allGalleryPhotos.length)
                  }
                  aria-label="Next photo"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
