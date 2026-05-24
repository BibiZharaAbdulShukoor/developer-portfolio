/**
 * This page will defien Profile Component
 * Let's explain the Modern Minimalist Design: Clean profile card with image, title, and bio in the below
 * Features: All data from props, responsive layout
 */

interface ProfileProps {
  image: string;
  title: string;
  bio: string;
}

export default function Profile({ image, title, bio }: ProfileProps) {
  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-4xl mx-auto">
          {/* Profile Image */}
          <div className="flex justify-center">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-lg overflow-hidden shadow-lg border border-border">
              <img
                src={image}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Let's define Profile Info */}
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                About Me
              </h2>
              <p className="text-xl text-accent font-semibold">{title}</p>
            </div>

            <p className="text-lg text-foreground leading-relaxed">{bio}</p>

            {/* Let's define Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="text-center">
                <p className="text-3xl font-bold text-accent">4+</p>
                <p className="text-sm text-muted-foreground">
                  Years Experience
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-accent">25+</p>
                <p className="text-sm text-muted-foreground">Projects Done</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-accent">100%</p>
                <p className="text-sm text-muted-foreground">Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
