import React from 'react';
import Image from 'next/image';
import styles from './FounderNote.module.css';
import Reveal from './Reveal';

type FounderNoteProps = {
  /** Small label above the heading, e.g. "A note from the founder". */
  label: string;
  heading: string;
  /** Body paragraphs. Nodes rather than strings so a word can be emphasised. */
  paragraphs: React.ReactNode[];
  /** Handwritten signature line, e.g. "— Abhinav". */
  signature: string;
  /** Mono attribution beneath the signature. */
  attribution: React.ReactNode;
  /** Optional founder portrait image URL. */
  avatarSrc?: string;
};

/**
 * The founder's letter rendered as a grounded studio note.
 */
export default function FounderNote({
  label,
  heading,
  paragraphs,
  signature,
  attribution,
  avatarSrc,
}: FounderNoteProps) {
  return (
    <Reveal className={styles.card}>
      <div className={styles.headerRow}>
        {avatarSrc && (
          <Image
            src={avatarSrc}
            alt="Abhinav Sharma, Founder of DBERT"
            width={56}
            height={56}
            loading="eager"
            className={styles.avatar}
          />
        )}
        <div>
          <div className="doclabel">{label}</div>
          <h2>{heading}</h2>
        </div>
      </div>
      <div className={styles.body}>
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <div className={styles.sign}>
        <span className={styles.sig}>{signature}</span>
        <span className={styles.attribution}>{attribution}</span>
      </div>
    </Reveal>
  );
}
