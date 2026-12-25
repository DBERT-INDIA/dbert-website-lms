import React from 'react';
import Link from 'next/link';
import styles from './homeR3.module.css';
import { R3_HIRING_ROLES, R3_PRODUCTS } from './r3Data';
import { ArrowIcon, OutIcon } from './R3Icons';

export default function HomeEcosystemSections() {
  return (
    <>
      {/* Enterprise SaaS Products Grid */}
      <section className={styles.ecosystemBand} id="products" aria-labelledby="eco-products-heading">
        <div className={styles.shell}>
          <div className={styles.ecoHead}>
            <div>
              <div className={styles.overline}>Enterprise AI systems</div>
              <h2 id="eco-products-heading">Software hardened in studio production</h2>
            </div>
            <Link className={styles.textlink} href="/ai-solutions">
              <span>Explore enterprise AI solutions</span>
              <OutIcon className={styles.ico} />
            </Link>
          </div>

          <div className={styles.productGrid}>
            {R3_PRODUCTS.map((item) => (
              <Link key={item.href} href={item.href} className={styles.productCard}>
                <span className={styles.productMeta}>{item.meta}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className={styles.productMore}>
                  <span>View product</span>
                  <ArrowIcon className={styles.ico} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring & 223-City Institutional Partnerships */}
      <section className={styles.ecosystemBand} aria-labelledby="home-hiring-heading">
        <div className={styles.shell}>
          <div className={styles.hiringCard}>
            <div>
              <div className={styles.overline}>Now hiring · 223-city expansion</div>
              <h2 id="home-hiring-heading">Join our academic counseling &amp; institutional partnership teams</h2>
              <p>
                We are hiring part-time EdTech telecalling counselors and B2B institutional partnership executives
                (₹8,000–₹15,000/month + revenue incentives), and onboarding Authorized Study Centers across 223 cities.
              </p>
            </div>

            <div className={styles.hiringStack}>
              {R3_HIRING_ROLES.map((role) => (
                <Link key={role.target} href={role.href} className={styles.hiringLink}>
                  <div>
                    <div className={styles.hiringTitle}>{role.title}</div>
                    <div className={styles.hiringSub}>{role.sub}</div>
                  </div>
                  <ArrowIcon className={styles.ico} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contextual SEO Mesh & Domain Authority Notice */}
      <section className={styles.ecosystemBand} aria-labelledby="what-is-dbert-heading">
        <div className={`${styles.shell} ${styles.seoAbout}`}>
          <h2 id="what-is-dbert-heading">What is DBERT?</h2>
          <p>
            DBERT — Digital Blinc Education Research and Technology — is an AI venture studio based in Delhi NCR,
            India. It runs an <Link href="/startups">AI startup incubator in India</Link>, taking equity instead of
            early cash burn and delivering <Link href="/startups/services">startup incubation services</Link> from
            architecture through MVP. It ships <Link href="/ai-solutions">enterprise AI solutions</Link> built for
            studio production, including VPC LLM chat, document AI, and{' '}
            <Link href="/verify">verifiable certificates</Link>,{' '}
            <Link href="/fellows/verified">verified fellows</Link>, and our{' '}
            <Link href="/verify/directory">pre-vetted engineers directory</Link>. And it runs{' '}
            <Link href="/learners">AI career programs</Link>, <Link href="/ojt">120-hour college OJT</Link>, and{' '}
            <Link href="/learners/courses">domain courses</Link> spanning Launchpad, Accelerate, and the Applied
            Fellowship. Compare{' '}
            <Link href="/blog/dbert-vs-unstop-vs-internshala-india-internships-2027">
              DBERT vs Unstop &amp; Internshala
            </Link>
            , review <Link href="/pricing">transparent program pricing</Link>, or read the{' '}
            <Link href="/blog">engineering blog</Link>.
          </p>

          <div className={styles.migrationBanner}>
            <div className={styles.migrationTitle}>Official Domain Notice: DBERT.online is Now DBERT.in</div>
            <p>
              Please note that <strong>dbert.online is not the active platform</strong>. All official operations,
              startup incubation tracks, and learner credentials have permanently moved to <strong>dbert.in</strong>.
              Read our <Link href="/dbert-online">dbert.online domain migration advisory</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
