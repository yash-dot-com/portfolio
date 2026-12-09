"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";
import {
  isInterfaceSoundMuted,
  playInterfaceSound,
  setInterfaceSoundMuted,
  subscribeToInterfaceSound,
} from "@/lib/interface-sound";

export function InterfaceSound() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        !event.isTrusted ||
        event.button !== 0 ||
        !(event.target instanceof Element)
      )
        return;

      const control = event.target.closest(
        '[data-interface-sound="disclosure"]',
      );
      if (!control || control.matches(':disabled, [aria-disabled="true"]'))
        return;

      const expanded =
        control.getAttribute("aria-expanded") === "true" ||
        control.parentElement?.matches("details[open]");
      playInterfaceSound(expanded ? "collapse" : "expand");
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}

export function SoundToggle() {
  const muted = useSyncExternalStore(
    subscribeToInterfaceSound,
    isInterfaceSoundMuted,
    () => false,
  );
  const Icon = muted ? VolumeX : Volume2;

  return (
    <button
      type="button"
      className="contact-link back-link cursor-pointer"
      aria-label="Mute interface sounds"
      aria-pressed={muted}
      title={muted ? "Unmute interface sounds" : "Mute interface sounds"}
      onClick={() => setInterfaceSoundMuted(!muted)}
    >
      <Icon size={16} aria-hidden="true" />
    </button>
  );
}
