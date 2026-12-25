import React from 'react';
import Link from 'next/link';
import styles from './homeR3.module.css';
import { OutIcon } from './R3Icons';

export default function ClosingCtaSection() {
  return (
    <section className={styles.closing}>
      <div className={styles.shell}>
        <h2 className={styles.focus}>Have a project in mind?</h2>
        <div>
          <p className={styles.note}>Tell us what you’re working on and where you need help.</p>
          <div className={styles.closingActions}>
            <Link className={styles.cta} href="/about/contact">
              <span>Contact DBERT</span>
              <OutIcon className={styles.ico} />
            </Link>
            <Link className={styles.textlink} href="/startups/register">
              <span>Full incubation application</span>
              <OutIcon className={styles.ico} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
