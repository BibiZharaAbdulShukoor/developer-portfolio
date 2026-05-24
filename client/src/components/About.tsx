/**
 * This page will define About Component
 * Let's explain the Modern Minimalist Design: Introduction with expandable hobbies list in below
 * Features: i try to use from useState for Show More/Less, JSX list rendering
 */

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface AboutProps {
  introduction: string;
  goals: string;
  hobbies: string[];
}

export default function About({ introduction, goals, hobbies }: AboutProps) {
  const [showMore, setShowMore] = useState(false);

  // I wanna to display limited hobbies initially in this part
  const displayedHobbies = showMore ? hobbies : hobbies.slice(0, 4);

  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="container max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12">
          About Me
        </h2>

        {/* Introduction section */}
        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Who I Am
            </h3>
            <p className="text-lg text-foreground leading-relaxed">
              {introduction}
            </p>
          </div>

          {/* Goals section */}
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              My Goals
            </h3>
            <p className="text-lg text-foreground leading-relaxed">{goals}</p>
          </div>

          {/* My Hobbies*/}
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              My Hobbies & Interests
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {displayedHobbies.map((hobby, index) => (
                <div
                  key={index}
                  className="p-4 bg-secondary rounded-lg border border-border hover:border-accent transition-colors duration-200"
                >
                  <p className="text-foreground font-medium">{hobby}</p>
                </div>
              ))}
            </div>

            {/* Let's define Show More/Less Button */}
            {hobbies.length > 4 && (
              <button
                onClick={() => setShowMore(!showMore)}
                className="flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:shadow-lg transition-all duration-200 hover:scale-105"
              >
                {showMore ? "Show Less" : "Show More"}
                <ChevronDown
                  size={20}
                  className={`transition-transform duration-300 ${
                    showMore ? "rotate-180" : ""
                  }`}
                />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
