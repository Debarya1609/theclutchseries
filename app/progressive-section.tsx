"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type ProgressiveSectionProps = {
  children: ReactNode;
  className: string;
  id?: string;
  skeletonVariant: "mission" | "tournaments" | "contact";
};

/* Renders lightweight skeletons before each heavy section scrolls into view. */
function SectionSkeleton({ variant }: { variant: ProgressiveSectionProps["skeletonVariant"] }) {
  if (variant === "mission") {
    return (
      <div className="section-skeleton section-skeleton-mission" aria-hidden="true">
        <div className="skeleton-heading" />
        <div className="mission-skeleton-grid">
          <span className="mission-skeleton-shape" />
          <span className="mission-skeleton-shape mission-skeleton-shape-mid" />
          <span className="mission-skeleton-shape" />
        </div>
        <div className="skeleton-copy skeleton-copy-wide" />
        <div className="skeleton-copy skeleton-copy-wide" />
        <div className="skeleton-copy skeleton-copy-medium" />
      </div>
    );
  }

  if (variant === "tournaments") {
    return (
      <div className="section-skeleton section-skeleton-tournaments" aria-hidden="true">
        <div className="skeleton-heading skeleton-heading-center" />
        <div className="skeleton-art skeleton-art-controller" />
        <div className="countdown-skeleton">
          <span className="countdown-skeleton-card" />
          <span className="countdown-skeleton-card" />
          <span className="countdown-skeleton-card" />
          <span className="countdown-skeleton-card" />
        </div>
      </div>
    );
  }

  return (
    <div className="section-skeleton section-skeleton-contact" aria-hidden="true">
      <div className="skeleton-heading skeleton-heading-center" />
      <div className="skeleton-copy skeleton-copy-small" />
      <div className="skeleton-copy skeleton-copy-wide" />
      <div className="skeleton-copy skeleton-copy-medium" />
      <div className="social-skeleton-row">
        <span className="social-skeleton-dot" />
        <span className="social-skeleton-dot" />
        <span className="social-skeleton-dot" />
      </div>
    </div>
  );
}

/* Mounts sections only when they approach the viewport, then lets CSS optimize off-screen painting. */
export default function ProgressiveSection({
  children,
  className,
  id,
  skeletonVariant,
}: ProgressiveSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={`${className} progressive-section ${isVisible ? "is-loaded" : "is-pending"}`}
    >
      {isVisible ? children : <SectionSkeleton variant={skeletonVariant} />}
    </section>
  );
}
