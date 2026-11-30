"use client";

import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  function handleClick() {
    setLikes((currentLikes) => currentLikes + 1);
  }

  return (
    <button className="like-button" onClick={handleClick} aria-live="polite">
      <span aria-hidden="true">♡</span>
      <span>Like</span>
      <span className="like-count">{likes}</span>
    </button>
  );
}
