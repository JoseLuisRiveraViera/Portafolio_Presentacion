"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight, Award, ChevronLeft, ChevronRight, Images, Info, Maximize2, Play } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useSiteLocale } from "@/components/site-preferences";

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  timestamp?: string;
  note?: string;
  format?: "portrait" | "landscape";
  category?: string;
}

interface ProjectModalProps {
  title: string;
  description: string;
  images: (string | ProjectImage)[];
  videoId?: string;
  triggerLabel?: string;
  triggerClassName?: string;
  children?: ReactNode;
  sourceNote?: string;
  theme?: string;
  category?: string;
  index?: number;
  stack?: string[];
  recognition?: string;
  href?: string;
}

type Format = NonNullable<ProjectImage["format"]>;

// Horizontal position of each neighbour, measured in slide widths from the centre.
const slideOffsets: Record<Format, number[]> = {
  portrait: [0, 0.86, 1.52, 2.1],
  landscape: [0, 0.7, 1.2, 1.6],
};

const pad = (value: number) => String(value).padStart(2, "0");

/** Circular distance between a slide and the active one, so neighbours wrap around. */
function circularOffset(index: number, current: number, total: number) {
  let offset = index - current;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

export function ProjectModal({ title, description, images, videoId, triggerLabel, triggerClassName = "text-link", children, sourceNote, theme, category: projectCategory, index, stack, recognition, href }: ProjectModalProps) {
  const { t } = useSiteLocale();
  const label = triggerLabel ?? t.gallery.open;
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [category, setCategory] = useState<string | null>(null);
  const [view, setView] = useState<"images" | "video">("images");
  const stageRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const activeThumbnail = useRef<HTMLButtonElement>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const captionId = useId();
  const gallery: ProjectImage[] = images.map((image, imageIndex) => typeof image === "string" ? { src: image, alt: `${title}, ${t.common.image} ${imageIndex + 1}` } : image);
  const categories = [...new Set(gallery.map((image) => image.category).filter((value): value is string => Boolean(value)))];
  const filteredGallery = category ? gallery.filter((image) => image.category === category) : gallery;
  const total = filteredGallery.length;
  const currentIndex = Math.min(activeIndex, Math.max(total - 1, 0));
  const activeImage = filteredGallery[currentIndex];
  const galleryTheme = (theme ?? title).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const galleryFormat: Format = gallery.length > 0 && gallery.every((image) => image.format === "portrait") ? "portrait" : "landscape";
  const sourceText = sourceNote ?? (videoId ? t.gallery.historical : undefined);
  const showImages = view === "images" && Boolean(activeImage);

  // Keeps the active thumbnail centred in the dock without scrolling the dialog itself.
  useEffect(() => {
    if (!open || view !== "images") return;
    const dock = dockRef.current;
    const thumbnail = activeThumbnail.current;
    if (!dock || !thumbnail) return;
    const reduceMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    dock.scrollTo({ left: thumbnail.offsetLeft - (dock.clientWidth - thumbnail.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
  }, [currentIndex, category, open, view]);

  function moveImage(direction: number) {
    if (total === 0) return;
    // Functional update so rapid presses (or a held arrow key) never skip a step.
    setActiveIndex((previous) => (Math.min(previous, total - 1) + direction + total) % total);
  }

  function selectCategory(nextCategory: string | null) {
    setCategory(nextCategory);
    setActiveIndex(0);
  }

  function changeOpen(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      setView("images");
      setCategory(null);
      setActiveIndex(0);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (view !== "images" || total < 2) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      moveImage(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  // Swipe (touch) or drag (mouse) horizontally on the stage to change the capture.
  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (view !== "images" || total < 2) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if ((event.target as HTMLElement).closest("button, a")) return;
    pointerStart.current = { x: event.clientX, y: event.clientY };
    suppressClick.current = false;
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) > 44 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
      suppressClick.current = true;
      moveImage(deltaX < 0 ? 1 : -1);
    }
  }

  function selectFromStage(slideIndex: number) {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    setActiveIndex(slideIndex);
  }

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogTrigger asChild>
        <button type="button" className={triggerClassName} aria-label={children != null ? label : undefined}>
          {children ?? <>{label} <ArrowUpRight size={18} aria-hidden="true" /></>}
        </button>
      </DialogTrigger>
      <DialogContent
        className="project-dialog"
        data-format={galleryFormat}
        closeLabel={t.common.close}
        onKeyDown={handleKeyDown}
        onOpenAutoFocus={(event) => {
          // Start on the stage so the arrow keys work straight away.
          event.preventDefault();
          stageRef.current?.focus({ preventScroll: true });
        }}
      >
        <header className="viewer-header">
          {(projectCategory || index !== undefined) && (
            <p className="project-meta viewer-meta">
              {index !== undefined && <span className="project-number" aria-hidden="true">{pad(index + 1)}</span>}
              {projectCategory && <span className="project-category">{projectCategory}</span>}
            </p>
          )}
          <DialogTitle className="viewer-title">{title}</DialogTitle>
        </header>

        {(videoId || (view === "images" && categories.length > 0)) && (
          <div className="viewer-controls">
            {videoId && (
              <div className="viewer-tabs" role="group" aria-label={t.gallery.content} style={{ "--tab-index": view === "images" ? 0 : 1 } as CSSProperties}>
                <button type="button" aria-pressed={view === "images"} onClick={() => setView("images")}>
                  <Images size={15} aria-hidden="true" /> {t.gallery.images}
                </button>
                <button type="button" aria-pressed={view === "video"} onClick={() => setView("video")}>
                  <Play size={15} aria-hidden="true" /> {t.common.video}
                </button>
              </div>
            )}
            {view === "images" && categories.length > 0 && (
              <div className="viewer-filters" role="group" aria-label={t.gallery.filters}>
                <button type="button" aria-pressed={category === null} onClick={() => selectCategory(null)}>{t.gallery.all}</button>
                {categories.map((item) => (
                  <button type="button" key={item} aria-pressed={category === item} onClick={() => selectCategory(item)}>{item}</button>
                ))}
              </div>
            )}
          </div>
        )}

        <div
          ref={stageRef}
          className="viewer-stage"
          data-theme={galleryTheme}
          data-view={view}
          role="region"
          aria-label={`${t.gallery.region} ${title}. ${t.gallery.keyboard}`}
          aria-describedby={showImages ? captionId : undefined}
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { pointerStart.current = null; }}
        >
          {view === "video" ? (
            <div className="viewer-video">
              <iframe src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`} title={`${t.gallery.videoTitle} ${title}`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
            </div>
          ) : activeImage ? (
            <>
              <div className="viewer-track" key={category ?? "all"}>
                {filteredGallery.map((image, slideIndex) => {
                  const offset = circularOffset(slideIndex, currentIndex, total);
                  const distance = Math.min(Math.abs(offset), 3);
                  const format: Format = image.format ?? "landscape";
                  const position = Math.sign(offset) * slideOffsets[format][distance];
                  return (
                    <div
                      key={`${image.src}-${slideIndex}`}
                      className="viewer-slide"
                      data-format={format}
                      data-distance={distance}
                      style={{ "--x": position, "--dir": Math.sign(offset) } as CSSProperties}
                      aria-hidden={offset !== 0 || undefined}
                      onClick={offset !== 0 ? () => selectFromStage(slideIndex) : undefined}
                    >
                      <div className="viewer-device" data-format={format}>
                        {format === "landscape" && (
                          <div className="viewer-browser-bar" aria-hidden="true">
                            <span /><span /><span /><span className="viewer-browser-name">{title}</span>
                          </div>
                        )}
                        <div className="viewer-screen">
                          <Image src={image.src} alt={offset === 0 ? image.alt : ""} fill quality={85} draggable={false} loading={distance <= 2 ? "eager" : "lazy"} sizes={format === "portrait" ? "(max-width: 760px) 160px, 320px" : "(max-width: 760px) 92vw, (max-width: 899px) 80vw, 760px"} className="object-contain" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              {total > 1 && (
                <>
                  <button type="button" className="viewer-arrow viewer-arrow--prev" aria-label={t.gallery.previous} onClick={() => moveImage(-1)}>
                    <ChevronLeft size={22} aria-hidden="true" />
                  </button>
                  <button type="button" className="viewer-arrow viewer-arrow--next" aria-label={t.gallery.next} onClick={() => moveImage(1)}>
                    <ChevronRight size={22} aria-hidden="true" />
                  </button>
                  <div className="viewer-dock" ref={dockRef} role="group" aria-label={t.gallery.select}>
                    {filteredGallery.map((image, thumbIndex) => (
                      <button
                        type="button"
                        key={`${image.src}-${thumbIndex}`}
                        ref={thumbIndex === currentIndex ? activeThumbnail : undefined}
                        className="viewer-thumb"
                        data-format={image.format ?? "landscape"}
                        aria-label={`${t.gallery.view} ${image.caption ?? `${t.common.image} ${thumbIndex + 1}`}`}
                        aria-pressed={thumbIndex === currentIndex}
                        onClick={() => setActiveIndex(thumbIndex)}
                      >
                        <Image src={image.src} alt="" fill draggable={false} sizes="64px" className="object-contain" />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <p className="viewer-empty">{t.gallery.empty}</p>
          )}
        </div>

        {showImages && activeImage && (
          <div className="viewer-info">
            <div className="viewer-progress">
              <span>{t.gallery.screen}</span>
              <span className="viewer-count">
                <span key={`${category ?? "all"}-${currentIndex}`} className="viewer-count-current">{pad(currentIndex + 1)}</span>
                <span aria-hidden="true"> / </span>{pad(total)}
              </span>
              <span className="viewer-progress-track" aria-hidden="true">
                <span style={{ transform: `scaleX(${(currentIndex + 1) / total})` }} />
              </span>
            </div>
            <p id={captionId} className="viewer-caption" aria-live="polite" aria-atomic="true">
              <span key={activeImage.src}>{activeImage.caption ?? `${title}, ${t.common.image} ${currentIndex + 1}`}</span>
            </p>
            {(activeImage.category || activeImage.timestamp || activeImage.note) && (
              <p className="viewer-note" key={`note-${activeImage.src}`}>
                {activeImage.category && <span>{activeImage.category}</span>}
                {activeImage.timestamp && <span>{t.common.video} {activeImage.timestamp}</span>}
                {activeImage.note && <span>{activeImage.note}</span>}
              </p>
            )}
          </div>
        )}

        <div className="viewer-about">
          <p className="viewer-label">{t.gallery.about}</p>
          <DialogDescription className="viewer-description">{description}</DialogDescription>
          {recognition && <p className="project-recognition"><Award size={15} aria-hidden="true" />{recognition}</p>}
          {stack?.length ? <ul className="project-stack viewer-stack" aria-label={t.projects.stack}>{stack.map((item) => <li key={item}>{item}</li>)}</ul> : null}
        </div>

        {(showImages || href || videoId) && (
          <div className="viewer-actions">
            {showImages && activeImage && (
              <a className="viewer-action" href={activeImage.src} target="_blank" rel="noopener noreferrer" aria-label={`${t.gallery.zoomImage}: ${activeImage.caption ?? title} (${t.common.newTab})`}>
                <Maximize2 size={15} aria-hidden="true" /> {t.gallery.zoom}
              </a>
            )}
            {href && (
              <a className="viewer-action viewer-action--primary" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${t.projects.site} ${title} (${t.common.newTab})`}>
                {t.projects.visit} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            {videoId && (
              <a className="viewer-action" href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener noreferrer">
                {t.gallery.youtube} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        )}

        {sourceText && <p className="viewer-source"><Info size={14} aria-hidden="true" />{sourceText}</p>}
      </DialogContent>
    </Dialog>
  );
}
