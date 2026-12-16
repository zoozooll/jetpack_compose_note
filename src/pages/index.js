import clsx from 'clsx';
import {translate} from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {translate({
            id: 'homepage.title',
            message: 'Android Development Knowledge Base',
          })}
        </Heading>
        <p className="hero__subtitle">
          {translate({
            id: 'homepage.tagline',
            message: 'Kotlin · Jetpack Compose · OkHttp quick reference',
          })}
        </p>
        <div className={styles.buttons}>
          <a className="button button--secondary button--lg" href="#kotlin">
            Kotlin
          </a>
          <a className="button button--secondary button--lg" href="#compose">
            Jetpack Compose
          </a>
          <a className="button button--secondary button--lg" href="#okhttp">
            OkHttp
          </a>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  return (
    <Layout
      title={translate({
        id: 'homepage.title',
        message: 'Android Development Knowledge Base',
      })}
      description={translate({
        id: 'homepage.description',
        message:
          'Core knowledge checklists for Kotlin, Jetpack Compose, and OkHttp in Android development',
      })}>
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
