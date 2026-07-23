"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, ImageOff } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ProjectImage } from "@/lib/projects";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ProjectGalleryProps {
  images: ProjectImage[];
  title: string;
}

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (images.length === 0) {
    return (
      <div className="flex aspect-video w-full items-center justify-center rounded-xl border border-border bg-muted text-muted-foreground">
        <ImageOff className="size-6" aria-hidden="true" />
      </div>
    );
  }

  const activeImage = images[activeIndex];
  const goTo = (index: number) => setActiveIndex((index + images.length) % images.length);

  return (
    <div className="flex flex-col gap-3">
      {/*
        The container's aspect-ratio always matches the screenshot's real
        pixel dimensions, and the image uses `object-contain` (no crop). This
        keeps every screenshot at its native aspect ratio so it never gets
        stretched or scaled in a mismatched box, which is what causes blurry,
        "torn" looking pixels.
      */}
      <motion.div
        layout
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="group relative w-full max-h-[70vh] overflow-hidden rounded-xl border border-border bg-muted"
        style={{ aspectRatio: `${activeImage.width} / ${activeImage.height}` }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeImage.src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={activeImage.src}
              alt={`${title} screenshot ${activeIndex + 1}`}
              fill
              priority={activeIndex === 0}
              quality={100}
              sizes="(min-width: 1024px) 800px, 100vw"
              className="object-contain"
            />
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Expand image"
          className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-lg bg-background/90 text-foreground opacity-0 ring-1 ring-border transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
        >
          <Expand className="size-4" aria-hidden="true" />
        </button>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-lg bg-background/90 text-foreground opacity-0 ring-1 ring-border transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-lg bg-background/90 text-foreground opacity-0 ring-1 ring-border transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>

            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {images.map((_, index) => (
                <span
                  key={index}
                  className={cn(
                    "h-1.5 w-1.5 rounded-full bg-background/70 transition-all",
                    index === activeIndex && "w-4 bg-background"
                  )}
                />
              ))}
            </div>
          </>
        )}
      </motion.div>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`View image ${index + 1}`}
              className={cn(
                "relative aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-md border transition-colors",
                index === activeIndex ? "border-primary" : "border-border hover:border-primary/40"
              )}
            >
              <Image src={image.src} alt="" fill quality={90} sizes="96px" className="object-cover object-top" />
            </button>
          ))}
        </div>
      )}

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-5xl border-none bg-transparent p-0 shadow-none ring-0 sm:max-w-5xl">
          <DialogTitle className="sr-only">
            {title} screenshot {activeIndex + 1}
          </DialogTitle>
          <div
            className="relative mx-auto w-full max-h-[85vh] overflow-hidden rounded-xl bg-black"
            style={{ aspectRatio: `${activeImage.width} / ${activeImage.height}` }}
          >
            <Image
              src={activeImage.src}
              alt={`${title} screenshot ${activeIndex + 1}`}
              fill
              quality={100}
              sizes="90vw"
              className="object-contain"
            />
          </div>
          {images.length > 1 && (
            <div className="flex items-center justify-center gap-3">
              <Button variant="outline" size="icon" onClick={() => goTo(activeIndex - 1)} aria-label="Previous image">
                <ChevronLeft />
              </Button>
              <span className="text-sm text-muted-foreground">
                {activeIndex + 1} / {images.length}
              </span>
              <Button variant="outline" size="icon" onClick={() => goTo(activeIndex + 1)} aria-label="Next image">
                <ChevronRight />
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
