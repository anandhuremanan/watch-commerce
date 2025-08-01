import React, { useState, useEffect } from "react";

interface TimeAngles {
  seconds: number;
  minutes: number;
  hours: number;
}

const AnimatedWatch: React.FC = () => {
  const [angles, setAngles] = useState<TimeAngles>({
    seconds: 0,
    minutes: 0,
    hours: 0,
  });

  const calculateAngles = (): TimeAngles => {
    const now = new Date();
    const seconds = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours() % 12;

    const secondAngle = seconds * 6;
    const minuteAngle = minutes * 6 + seconds * 0.1;
    const hourAngle = hours * 30 + minutes * 0.5;

    return {
      seconds: secondAngle,
      minutes: minuteAngle,
      hours: hourAngle,
    };
  };

  useEffect(() => {
    setAngles(calculateAngles());

    const interval = setInterval(() => {
      setAngles(calculateAngles());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="">
      <div className="relative w-[500px] h-[500px] overflow-hidden">
        {/* Watch Face - Base layer */}
        <img
          src="/image/watch/watch_img_1/watch_face.webp"
          alt="Watch Face"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Hour Hand */}
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src="/image/watch/watch_img_1/hour.webp"
            alt="Hour Hand"
            className="absolute w-full h-full object-cover transition-transform duration-1000 ease-linear"
            style={{
              transform: `rotate(${angles.hours}deg)`,
              transformOrigin: "center center",
            }}
          />
        </div>

        {/* Minute Hand */}
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src="/image/watch/watch_img_1/minute.webp"
            alt="Minute Hand"
            className="absolute w-full h-full object-cover transition-transform duration-1000 ease-linear"
            style={{
              transform: `rotate(${angles.minutes}deg)`,
              transformOrigin: "center center",
            }}
          />
        </div>

        {/* Second Hand */}
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src="/image/watch/watch_img_1/second.webp"
            alt="Second Hand"
            className="absolute w-full h-full object-cover transition-transform duration-75 ease-linear"
            style={{
              transform: `rotate(${angles.seconds}deg)`,
              transformOrigin: "center center",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default AnimatedWatch;
