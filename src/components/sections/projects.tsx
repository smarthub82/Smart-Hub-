"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { FadeIn } from "@/components/fade-in";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Eye } from "lucide-react";

const projectCategories = ["Standard", "Compact", "Masonry"];

const projectsData = [
  { id: "sales-1", category: "Standard", imageId: "sales-proof-1" },
  { id: "sales-2", category: "Standard", imageId: "sales-proof-2" },
  { id: "sales-3", category: "Compact", imageId: "sales-proof-3" },
  { id: "sales-4", category: "Compact", imageId: "sales-proof-4" },
  { id: "sales-5", category: "Masonry", imageId: "sales-proof-5" },
  { id: "sales-6", category: "Masonry", imageId: "sales-proof-6" },
  { id: "sales-7", category: "Standard", imageId: "sales-proof-7" },
  { id: "sales-8", category: "Compact", imageId: "sales-proof-8" },
  { id: "sales-9", category: "Masonry", imageId: "sales-proof-9" },
  { id: "sales-10", category: "Standard", imageId: "sales-proof-10" },
  { id: "sales-11", category: "Compact", imageId: "sales-proof-11" },
  { id: "sales-12", category: "Masonry", imageId: "sales-proof-12" },
  { id: "sales-13", category: "Standard", imageId: "sales-proof-13" },
  { id: "sales-14", category: "Compact", imageId: "sales-proof-14" },
  { id: "sales-15", category: "Masonry", imageId: "sales-proof-15" },
];

type Project = (typeof projectsData)[0];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const selectedImage = PlaceHolderImages.find(p => p.id === selectedProject?.imageId);

  return (
    <section id="projects" className="py-20 lg:py-32 bg-background/50">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">
            Sales <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Proof</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Visual evidence of successful campaigns and client results
          </p>
        </FadeIn>

        <Tabs defaultValue="Standard" className="w-full">
          <FadeIn>
            <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto mb-12">
              {projectCategories.map((cat) => (
                <TabsTrigger key={cat} value={cat}>
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </FadeIn>
          {projectCategories.map((cat) => (
            <TabsContent key={cat} value={cat}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {projectsData
                  .filter((p) => p.category === cat)
                  .map((project, index) => {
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
                                alt="Sales proof"
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                data-ai-hint={image.imageHint}
                              />
                            )}
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                               <Eye className="w-12 h-12 text-white" />
                            </div>
                          </div>
                        </Card>
                      </FadeIn>
                    );
                  })}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={(isOpen) => !isOpen && setSelectedProject(null)}>
        <DialogContent className="max-w-3xl p-0 border-border bg-card">
          {selectedProject && selectedImage && (
            <>
              <div className="relative aspect-video">
                 <Image
                    src={selectedImage.imageUrl}
                    alt="Sales Proof"
                    fill
                    className="object-cover rounded-t-lg"
                    data-ai-hint={selectedImage.imageHint}
                 />
              </div>
              <DialogHeader className="p-6 text-left">
                <DialogTitle className="text-2xl font-bold">Real Results, Real Growth</DialogTitle>
                <DialogDescription>
                    Here's a snapshot of the tangible success I help my clients achieve. Numbers don't lie.
                </DialogDescription>
              </DialogHeader>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Projects;
