import { useState } from "react";

const DEFAULT_PROFILE_IMAGE =
  "https://img.freepik.com/free-vector/user-blue-gradient_78370-4692.jpg";

const ProfileAvatar = ({ src, alt = "Profile photo", className = "" }) => {
  const imageSrc = typeof src === "string" ? src.trim() : "";
  const [failedSrc, setFailedSrc] = useState("");
  const showFallback =
    !imageSrc ||
    imageSrc.startsWith(DEFAULT_PROFILE_IMAGE) ||
    failedSrc === imageSrc;

  if (showFallback) {
    return (
      <div
        role="img"
        aria-label={`${alt} placeholder`}
        className={`${className} flex items-center justify-center bg-base-200 text-base-content/60`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="h-1/2 w-1/2 max-h-14 max-w-14"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      onError={() => setFailedSrc(imageSrc)}
    />
  );
};

export default ProfileAvatar;