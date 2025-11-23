import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Software Engineer</h3>
            <p className="text-muted-foreground text-justify">
              I’m a dedicated Software Engineer with hands-on experience in
              building responsive, secure, and high-performance web applications
              using modern technologies across both frontend and backend stacks.
            </p>
            <p className="text-muted-foreground text-justify">
              My expertise includes{" "}
              <span className="font-semibold">
                React, Nextjs , Redux, Tailwind CSS
              </span>{" "}
              on the frontend and
              <span className="font-semibold">
                {" "}
                Node.js, Express.js, and MongoDB
              </span>{" "}
              on the backend. I focus on creating clean, scalable solutions with
              smooth API integrations and intuitive user experiences.
            </p>

            <p className="text-muted-foreground">
              I’m passionate about learning new technologies and taking on
              challenging projects that push my limits. My goal is to innovate
              continuously and craft impactful digital products through clean
              code, creative problem-solving, and thoughtful design.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>

              <a
                href="https://drive.google.com/file/d/1_Ox32GhxwGfRrHjisfMfE4PwTqRPPoNn/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Right Content */}
          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Frontend Development
                  </h4>
                  <p className="text-muted-foreground">
                    Building responsive, high-performance web apps with React,
                    Next.js, Redux, and Tailwind CSS. Skilled in server-side
                    rendering (SSR) and optimized architectures for fast,
                    SEO-friendly experiences.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Backend Developments
                  </h4>
                  <p className="text-muted-foreground">
                    uilding robust and scalable APIs with Node.js, Express, and
                    MongoDB. Skilled in secure authentication using JWT tokens
                    and performing complex data operations with MongoDB
                    aggregations for efficient and reliable applications
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
