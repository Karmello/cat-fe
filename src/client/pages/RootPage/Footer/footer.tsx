import { memo } from 'react'
import { useTranslation } from 'react-i18next'
import { Segment, Grid, Header, Divider } from 'semantic-ui-react'

import { APP_EMAIL } from 'client/utils'

import styles from './footer.module.scss'

const Footer = () => {
  const { t } = useTranslation()

  return (
    <Segment inverted vertical className={styles.footer}>
      <Grid stackable inverted divided columns={3} textAlign="center">
        <Grid.Column width={5} textAlign="center">
          <div className={styles.sectionContainer}>
            <Header
              as="h4"
              inverted
              content={t('rootPage.footer.section1.header')}
              className={styles.header}
            ></Header>
            <Divider />
          </div>
        </Grid.Column>
        <Grid.Column width={5} textAlign="center">
          <div className={styles.sectionContainer}>
            <Header
              as="h4"
              inverted
              content={t('rootPage.footer.section2.header')}
              className={styles.header}
            ></Header>
            <Divider />
          </div>
        </Grid.Column>
        <Grid.Column width={6} textAlign="center">
          <div className={styles.sectionContainer}>
            <Header
              as="h4"
              inverted
              content={t('rootPage.footer.section3.header')}
              className={styles.header}
            ></Header>
            <Divider />
            <a href={'mailto:' + APP_EMAIL} className={styles.link}>
              {APP_EMAIL}
            </a>
          </div>
        </Grid.Column>
      </Grid>
    </Segment>
  )
}

export default memo(Footer)
