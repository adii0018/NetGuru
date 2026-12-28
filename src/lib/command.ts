export const COMMAND_PALETTE_EVENT = "netguru:open-command-palette";
export const REPLAY_PRELOADER_EVENT = "netguru:replay-preloader";

export function openCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(COMMAND_PALETTE_EVENT));
  }
}

export function triggerPreloaderReplay() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(REPLAY_PRELOADER_EVENT));
  }
}
