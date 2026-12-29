'use client';

import { useEffect, useRef, useState } from 'react';
import Kiesel from './Kiesel';

interface IntroProps {
  /** The app's name, exactly as the brand writes it. Shown at the bottom of the screen. */
  appName: string;
  /** One or two sentences, in Kiesel's voice, saying what the app is. */
  text: string;
  /** Defaults to "Start". Use the app's language if it isn't English. */
  startLabel?: string;
  /** Called after the visitor presses Start. Omit it to just close the dialog and reveal the app. */
  onStart?: () => void;
}

/** The opening screen. The app loads behind it. It stays until the visitor presses Start. */
export default function Intro({ appName, text, startLabel = 'Start', onStart }: IntroProps) {
  const [open, setOpen] = useState(true);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.matches(':modal')) {
      // The server sends the dialog open so that it is there from the first paint. Only a modal
      // dialog also keeps the keyboard and screen readers out of the app behind it.
      dialog.removeAttribute('open');
      dialog.showModal();
      dialog.focus();
    }
  }, []);

  if (!open) return null;

  const handleStart = () => {
    setOpen(false);
    onStart?.();
  };

  return (
    <dialog
      ref={dialogRef}
      open
      tabIndex={-1}
      aria-labelledby="intro-name"
      aria-describedby="intro-text"
      onCancel={(event) => event.preventDefault()}
      // Browsers let a repeated Escape through even so.
      onClose={() => dialogRef.current?.showModal()}
      className="fixed inset-0 z-50 m-0 flex h-dvh max-h-none w-screen max-w-none flex-col items-center overflow-y-auto bg-[#edebe6] p-6 text-[#1c1c1a] outline-none"
    >
      <div className="my-auto flex shrink-0 flex-col items-center gap-8 [@media(max-height:35rem)]:flex-row">
        <p id="intro-text" className="max-w-sm rounded-3xl bg-white px-6 py-4 text-center text-lg text-balance">
          {text}
        </p>
        <div className="mt-10 flex shrink-0 flex-col items-center">
          <Kiesel mood="happy" faceColor="#edebe6" className="w-44 origin-bottom motion-safe:animate-[kiesel-bounce_1.1s_infinite]" />
          <span aria-hidden className="h-2 w-28 rounded-full bg-black/15 motion-safe:animate-[kiesel-shadow_1.1s_infinite]" />
        </div>
        <button
          type="button"
          onClick={handleStart}
          className="rounded bg-[#1c1c1a] px-8 py-3 text-sm font-bold text-white"
        >
          {startLabel}
        </button>
      </div>
      <div className="flex flex-col items-center gap-4">
        <p id="intro-name" className="text-3xl font-bold tracking-tight">{appName}</p>
      </div>
    </dialog>
  );
}
