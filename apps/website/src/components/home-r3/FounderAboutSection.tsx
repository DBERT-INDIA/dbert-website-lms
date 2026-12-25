import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './homeR3.module.css';
import { OutIcon } from './R3Icons';

export default function FounderAboutSection() {
  return (
    <section className={`${styles.about} ${styles.shell}`} id="about">
      <figure>
        <Image
          src="/founder.jpg"
          width={429}
          height={429}
          alt="Abhinav Sharma, founder of DBERT"
        />
        <figcaption>
          Abhinav Sharma <span>Founder, DBERT</span>
        </figcaption>
      </figure>

      <div>
        <div className={styles.overline}>The people behind the work</div>
        <h2 className={styles.focus}>Why we teach through project work</h2>
        <p>
          For a founder, a file upload needs to work every time. For a learner, it’s a chance to understand how a small
          change can break something a user depends on.
        </p>
        <p>
          A useful code review ends with a test. If someone changes the upload code next month, that test should catch a
          missing byte before a user does.
        </p>
        <Link className={styles.textlink} href="/about/team">
          <span>Meet the team</span>
          <OutIcon className={styles.ico} />
        </Link>
      </div>
    </section>
  );
}
