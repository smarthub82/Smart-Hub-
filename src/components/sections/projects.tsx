"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { FadeIn } from "@/components/fade-in";

type Project = {
  id: string;
  title: string;
  type: string;
  imageId: string;
};

const projectsData: Project[] = [
  { id: "1", title: "Project Alpha", type: "Web Design", imageId: "project-alpha" },
  { id: "2", title: "Project Beta", type: "Branding", imageId: "project-beta" },
  { id: "3", title: "Project Gamma", type: "Marketing", imageId: "project-gamma" },
  { id: "4", title: "Project Delta", type: "Development", imageId: "project-delta" },
  { id: "5", title: "Project Epsilon", type: "UX Design", imageId: "project-epsilon" },
  { id: "6", title: "Project Zeta", type: "E-commerce", imageId: "project-zeta" },
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const selectedImage = PlaceHolderImages.find(p => p.id === selectedProject?.imageId);

  return (
    <section id="projects" className="py-20 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">
            Featured <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => {
            const image = PlaceHolderImages.find(p => p.id === project.imageId);
            return (
              <FadeIn key={project.id} delay={index * 100}>
                <Card
                  className="bg-card border-border group overflow-hidden cursor-pointer transition-all duration-300 hover:border-primary hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="relative h-60 overflow-hidden">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        data-ai-hint={image.imageHint}
                      />
                    )}
                  </div>
                  <CardContent className="p-6">
                    <p className="text-sm text-accent font-semibold mb-1">{project.type}</p>
                    <h3 className="text-xl font-bold">{project.title}</h3>
                  </CardContent>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={(isOpen) => !isOpen && setSelectedProject(null)}>
        <DialogContent className="max-w-3xl p-0 border-border bg-card">
          {selectedProject && selectedImage && (
            <>
              <div className="relative aspect-video">
                 <Image
                    src={selectedImage.imageUrl}
                    alt={selectedProject.title}
                    fill
                    className="object-cover rounded-t-lg"
                    data-ai-hint={selectedImage.imageHint}
                 />
              </div>
              <DialogHeader className="p-6 text-left">
                <DialogTitle className="text-2xl font-bold">{selectedProject.title}</DialogTitle>
                <p className="text-accent font-semibold">{selectedProject.type}</p>
              </DialogHeader>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Projects;
