"use client";

import { useRef, useState } from "react";
import styles from "./PrintViewer.module.css";

/**
 * The printed page in a native modal dialog: the browser makes the rest of the
 * page inert, closes it on Escape and returns focus to the opening button.
 * Without JavaScript the page's own link to the full image still works.
 */
export function PrintViewer({
  src,
  label,
  openLabel,
  closeLabel,
  fullLabel,
}: {
  src: string;
  /** Title, outlet and date: used as the dialog's name and the scan's alt text. */
  label: string;
  openLabel: string;
  closeLabel: string;
  fullLabel: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  // Load the full-size scan only once someone opens the viewer.
  const [opened, setOpened] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpened(true);
          dialog.current?.showModal();
        }}
      >
        {openLabel}
      </button>
      <dialog ref={dialog} aria-label={label} className={styles.dialog}>
        <button type="button" className={styles.close} onClick={() => dialog.current?.close()}>
          {closeLabel}
        </button>
        {opened && (
          // Sanity file assets have no size metadata or resizing, which next/image needs.
          // shortcut: the full file loads at its own size; switch to an image field if scans get heavy.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={label} className={styles.scan} />
        )}
        <p>
          <a href={src}>{fullLabel}</a>
        </p>
      </dialog>
    </>
  );
}
