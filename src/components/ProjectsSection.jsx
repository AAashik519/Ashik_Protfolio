import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Github, X } from "lucide-react";

// Import your images
import trek1 from '../assets/trektil/trek1.png'
import trek2 from '../assets/trektil/trek2.png'
import trek3 from '../assets/trektil/trek3.png'
import trek4 from '../assets/trektil/trek4.png'
import trek5 from '../assets/trektil/trek5.png'
import trek6 from '../assets/trektil/trek6.png'
import trek7 from '../assets/trektil/trek7.png'
import trek8 from '../assets/trektil/trek8.png'
import trek9 from '../assets/trektil/trek9.png'

import uniedu1 from '../assets/uniedu/uniedu1.png'
import uniedu2 from '../assets/uniedu/uniedu2.png'
import uniedu3 from '../assets/uniedu/uniedu3.png'
import uniedu4 from '../assets/uniedu/uniedu4.png'
import uniedu5 from '../assets/uniedu/uniedu5.png'
import uniedu6 from '../assets/uniedu/uniedu6.png'
import uniedu7 from '../assets/uniedu/uniedu7.png'
import uniedu8 from '../assets/uniedu/uniedu8.png'
import uniedu9 from '../assets/uniedu/uniedu9.png'
import uniedu10 from '../assets/uniedu/uniedu10.png'

// Projects data
const projects = [
  {
    id: 1,
    title: "Trektil",
    description: "Trektil is an all-in-one travel app and marketplace that helps users search and book flights, hotels, attractions, and build synchronized itineraries for a smooth, stress-free trip.",
    images: [trek1, trek2, trek3, trek4, trek5, trek6, trek7, trek8, trek9],
    tags: ["React","Redux-Toolkit","Firebase","Stripe","REST Apis ","TailwindCSS", "Docker"],
    demoUrl: "https://www.trektil.com/",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "Uniedu",
    description: "UniEdu is a Finland-based education platform that helps international students apply to study in Finland, offering digital guidance and end-to-end application support.",
    images: [uniedu1, uniedu2, uniedu3, uniedu4, uniedu5, uniedu6, uniedu7, uniedu8, uniedu9, uniedu10],
    tags: ["React","Redux-Toolkit","Firebase","Django","REST Apis ","TailwindCSS"],
    demoUrl: "https://uniedu.fi/",
    githubUrl: "#",
  },
];

// Modal Component with Thumbnails
// Modal Component with Thumbnails
const ImageGalleryModal = ({ images, isOpen, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Reset index whenever a new project opens
  useEffect(() => {
    if (isOpen && images.length > 0) {
      setCurrentIndex(0);
    }
  }, [isOpen, images]);

  if (!isOpen) return null;

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-auto ">
      <div className="bg-white rounded-lg shadow-lg max-w-4xl w-full p-4 relative">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 bg-gray-200 rounded-full p-2 hover:bg-gray-300 z-50"
        >
          <X size={20}  className="text-black" />
        </button>

        {/* Main Image with Slider Buttons */}
        <div className="relative mb-4">
          <img
            src={images[currentIndex]}
            className="w-[600px] max-h-[500px] object-cover rounded-md"
          />

          {/* Left Button */}
          <button
            onClick={prevImage}
            className="absolute top-1/2 -translate-y-1/2 left-2 bg-gray-200 rounded-full p-2 hover:bg-gray-300 z-50"
          >
            <ChevronLeft size={24}  className="text-black" />
          </button>

          {/* Right Button */}
          <button
            onClick={nextImage}
            className="absolute top-1/2 -translate-y-1/2 right-2 bg-gray-200 rounded-full p-2 hover:bg-gray-300 z-50"
          >
            <ChevronRight size={24} className="text-black"/>
          </button>
        </div>

        {/* Thumbnails */}
        <div className="flex gap-2 overflow-x-auto">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              className={`w-20 h-20 object-cover rounded-md cursor-pointer border-2 ${
                index === currentIndex ? "border-primary" : "border-transparent"
              }`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};


// Main Projects Section
export const ProjectsSection = () => {
  const [openProject, setOpenProject] = useState(null);

  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover">

              {/* Banner Image */}
              <div
                className="h-64 md:h-64 cursor-pointer overflow-hidden"
                onClick={() => setOpenProject(project)}
              >
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>

                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a href={project.demoUrl} target="_blank" className="text-foreground/80 hover:text-primary">
                      <ExternalLink size={20} />
                    </a>
                    <a href={project.githubUrl} target="_blank" className="text-foreground/80 hover:text-primary">
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a className="cosmic-button w-fit flex items-center mx-auto gap-2" target="_blank" href="https://github.com/AAashik519">
            Check My Github <ArrowRight size={16} />
          </a>
        </div>

        {/* Modal */}
        <ImageGalleryModal
          images={openProject?.images || []}
          isOpen={!!openProject}
          onClose={() => setOpenProject(null)}
        />
      </div>
    </section>
  );
};
