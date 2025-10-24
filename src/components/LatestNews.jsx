import React from "react";
import Marquee from "react-fast-marquee";

const LatestNews = () => {
  return (
    <div className="flex items-center gap-5 p-3 bg-base-200">
      <p className="text-base-100 bg-secondary px-5 py-2 rounded-md">Latest</p>
      <Marquee pauseOnHover={true} speed={80}>
        <p className="font-semibold mx-3">
          Israel’s parliament advances a bill to formally annex the occupied
          West Bank, in a narrow 25-24 vote, sparking international
          condemnation.
        </p>
        <p className="font-semibold mx-3">
          In Japan, the newly-appointed Prime Minister is preparing an economic
          stimulus package surpassing last year’s $92 billion to tackle rising
          inflation.
        </p>
        <p className="font-semibold mx-3">
          Russia launches a wave of missile and drone strikes across Ukraine,
          including attacks in Kyiv, as diplomatic efforts stall and a planned
          meeting between Donald Trump and Vladimir Putin is cancelled.
        </p>
      </Marquee>
    </div>
  );
};

export default LatestNews;
