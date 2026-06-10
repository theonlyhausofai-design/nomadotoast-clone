"use client";

import { useState, useEffect } from "react";

export function TempoDisplay() {
  const [time, setTime] = useState("");

  useEffect(() => {
    function updateTime() {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Tokyo",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      );
    }
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="c-tempo">
      <p className="c-tempo__text">
        {time} <span className="c-tempo__colon">:</span> TOKYO
      </p>
    </div>
  );
}
