import { APPLE_STORE_URL, PLAY_STORE_URL } from "../constants/storeLinks";

export const COMING_SOON_PATH = "/coming-soon";

export const getAppleStoreHref = () => APPLE_STORE_URL.trim() || COMING_SOON_PATH;
export const getPlayStoreHref = () => PLAY_STORE_URL.trim() || COMING_SOON_PATH;

// For generic "Download app" buttons: iOS devices get the App Store link,
// everything else gets Google Play. Falls back to /coming-soon when unset.
export const getDownloadHref = () => {
    const isIOS =
        typeof navigator !== "undefined" && /iPad|iPhone|iPod/i.test(navigator.userAgent);
    return isIOS ? getAppleStoreHref() : getPlayStoreHref();
};

export const openDownload = (push: (path: string) => void) => {
    const href = getDownloadHref();
    if (/^https?:\/\//i.test(href)) {
        window.location.assign(href);
        return;
    }
    push(href);
};