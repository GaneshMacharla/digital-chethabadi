// Publisher ID from AdSense, e.g. "ca-pub-1234567890123456". Ads stay off until it is set.
export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "";

// Optional ad unit slot ID for the in-page banner. Without it, only Auto ads run.
export const ADSENSE_SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT ?? "";
