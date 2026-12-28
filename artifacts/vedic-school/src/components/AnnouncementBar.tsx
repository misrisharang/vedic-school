import React, { useRef, useEffect, useCallback } from 'react';
import { X } from 'lucide-react';
import { useDemoModal } from '@/context/DemoModalContext';
import { trackCtaClick } from '@/lib/analytics';
import { cn } from '@/lib/utils';

/**
 * ==============================================================================
 * THE VEDIC SCHOOL — TOP ANNOUNCEMENT BAR
 * ==============================================================================
 * Opens the free class registration modal.
 */
export interface AnnouncementBarProps {
  onDismiss?: () => void;
  className?: string;
}

export function AnnouncementBar({ onDismiss, className }: AnnouncementBarProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const { openDemoModal } = useDemoModal();

  // Measure and synchronize the announcement bar height into a CSS variable
  // so the layout/hero section can push down seamlessly without any overlap.
  useEffect(() => {
    const updateHeight = () => {
      if (barRef.current) {
        const height = barRef.current.offsetHeight;
        document.documentElement.style.setProperty('--announcement-bar-height', `${height}px`);
      }
    };

    updateHeight();
    // Observe the bar itself: its height also changes when web fonts finish
    // loading and the text rewraps, which a window resize listener misses.
    const observer = new ResizeObserver(updateHeight);
    if (barRef.current) observer.observe(barRef.current);

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleCtaClick = useCallback(() => {
    trackCtaClick('book_free_demo', 'announcement_bar', 'vedic_maths');
    openDemoModal();
  }, [openDemoModal]);

  const handleDismiss = useCallback(() => {
    document.documentElement.style.setProperty('--announcement-bar-height', '0px');
    onDismiss?.();
  }, [onDismiss]);

  return (
    <aside
      ref={barRef}
      role="region"
      aria-label="Announcement"
      className={cn(
        'w-full bg-primary text-white relative z-50 selection:bg-white/20 selection:text-white',
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 xl:px-8 py-2 sm:py-2.5 flex items-center justify-between gap-3 text-xs sm:text-[13px] md:text-sm">
        {/* Main Content Area (Centered) */}
        <div className="flex-1 flex flex-wrap items-center justify-center text-center gap-x-2.5 sm:gap-x-3 gap-y-1.5 pr-8 sm:pr-10 lg:pr-0 pl-1 sm:pl-0">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 flex-wrap justify-center text-center">
            <span className="tracking-tight text-center">
              <span className="font-semibold text-white">What if Maths felt easier for your child?</span>{' '}
              <span className="text-white/95 font-normal">Register for a free class with Meenakshi.</span>
            </span>
          </div>

          {/* Subtle Divider (Desktop lg+) */}
          <span
            className="hidden lg:inline text-white/40 select-none font-light"
            aria-hidden="true"
          >
            |
          </span>

          {/* Contrasting Cream CTA Button */}
          <button
            type="button"
            onClick={handleCtaClick}
            className="inline-flex items-center gap-1 px-3 sm:px-3.5 py-1 sm:py-1 rounded-full bg-[#FAF6F0] hover:bg-white text-primary font-medium text-xs sm:text-[13px] shadow-2xs hover:shadow-xs transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary shrink-0"
            aria-label="Register for a free class with Meenakshi"
          >
            <span>Register now</span>
            <span className="font-sans leading-none text-xs sm:text-sm transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </button>
        </div>

        {/* Dismiss Button (Far Right) */}
        <div className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 shrink-0">
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss announcement"
            className="p-1 rounded-md text-white/80 hover:text-white hover:bg-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
