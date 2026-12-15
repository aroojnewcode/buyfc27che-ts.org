/**
 * Partner checkout URLs (Zadeyo / UROOJ).
 * All visible Get access / Buy CTAs resolve through src/config/checkout.ts — do not hardcode elsewhere.
 */

/** Lite, Pro, hub, header, blog combat CTAs, and generic “Get access” buttons */
export const WARFRAME_CHECKOUT_URL =
  'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fwarframe&sf=zadeyo';

/** HWID Spoofer product buttons only */
export const HWID_SPOOFER_CHECKOUT_URL =
  'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fhwid-spoofer&sf=zadeyo';

/** UGC / account recovery product buttons only */
export const UGC_CHECKOUT_URL =
  'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fugc&sf=zadeyo';

/** Cloud DMA product buttons only */
export const CLOUD_DMA_CHECKOUT_URL =
  'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fcloud-dma&sf=zadeyo';

/** Camouflage / Unlock All (skin changer) product buttons only */
export const SKIN_CHANGER_CHECKOUT_URL =
  'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fskin-changer&sf=zadeyo';

/** Checkout destinations keyed by internal product id. */
export const CHECKOUT_URLS = {
  warframe: WARFRAME_CHECKOUT_URL,
  skinChanger: SKIN_CHANGER_CHECKOUT_URL,
  hwidSpoofer: HWID_SPOOFER_CHECKOUT_URL,
  ugc: UGC_CHECKOUT_URL,
  cloudDma: CLOUD_DMA_CHECKOUT_URL,
};

/** @deprecated Renamed — use WARFRAME_CHECKOUT_URL */
export const R6_CHECKOUT_URL = WARFRAME_CHECKOUT_URL;