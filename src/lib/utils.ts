import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Gtag = (command: 'event', action: string, params: Record<string, unknown>) => void;

// Google Analytics event tracking
export function trackEvent(action: string, category: string, label?: string, value?: number) {
  const gtag = typeof window !== 'undefined' ? (window as Window & { gtag?: Gtag }).gtag : undefined;
  if (gtag) {
    gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
}

// Track button clicks
export function trackButtonClick(buttonName: string, section?: string) {
  trackEvent('click', 'button', `${section ? section + ' - ' : ''}${buttonName}`);
}
