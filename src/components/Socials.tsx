"use client";

import GitHubCalendar from "react-github-calendar";

export function Socials() {
  return (
    <section id="socials" className="bg-secondary py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Find Me Online
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-center lg:text-left">
              My GitHub Activity
            </h3>
            <div className="p-4 bg-card rounded-lg shadow-sm">
              <GitHubCalendar username="your-github-username" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4 text-center lg:text-left">
              My Latest Tweets
            </h3>
            <div className="bg-card rounded-lg shadow-sm overflow-hidden">
              <a
                className="twitter-timeline"
                data-height="500"
                data-dnt="true"
                data-theme="dark"
                href="https://twitter.com/your-twitter-username?ref_src=twsrc%5Etfw"
              >
                Tweets by your-twitter-username
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 