// Tracking helper for Meta Pixel and Microsoft Clarity

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
    clarity?: (...args: any[]) => void;
  }
}

/**
 * Tracks InitiateCheckout event on Meta Pixel and tags Clarity
 */
export const trackInitiateCheckout = (planName: string, value: number) => {
  try {
    // Meta Pixel InitiateCheckout event
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout', {
        content_name: planName,
        content_category: 'E-book / Curso Digital',
        value: value,
        currency: 'BRL',
      });
    }

    // Microsoft Clarity custom event/tag
    if (typeof window !== 'undefined' && typeof window.clarity === 'function') {
      window.clarity('event', 'initiate_checkout', {
        plan: planName,
        price: value,
      });
    }
  } catch (err) {
    console.debug('Tracking error:', err);
  }
};

/**
 * Tracks custom interactions (e.g. Scratch Card Reveal, Bonus Claim, CTA Click)
 */
export const trackCustomEvent = (eventName: string, params?: Record<string, any>) => {
  try {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('trackCustom', eventName, params);
    }
    if (typeof window !== 'undefined' && typeof window.clarity === 'function') {
      window.clarity('event', eventName, params);
    }
  } catch (err) {
    console.debug('Tracking custom event error:', err);
  }
};
