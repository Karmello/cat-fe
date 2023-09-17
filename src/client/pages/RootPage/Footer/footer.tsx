import { memo } from 'react'
import { useTranslation } from 'react-i18next'
import { Segment, Grid, Header, Divider, Button, Image } from 'semantic-ui-react'

import { APP_EMAIL } from 'client/utils'
import { getAssetUrl } from 'client/services'
import { usePage, useEnvContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './footer.module.scss'

const Footer = () => {
  const { t } = useTranslation()
  const { navigateTo } = usePage()
  const { donationPaymentLink } = useEnvContext()

  const onAboutMoreClick = () => {
    navigateTo({ path: '/about' })
  }

  const onDonationMoreClick = () => {
    window.open(donationPaymentLink, '_blank')
  }

  return (
    <Segment inverted vertical className={styles.footer}>
      <Grid stackable inverted divided="vertically" columns={3} textAlign="center">
        <Grid.Column
          width={5}
          textAlign="center"
          className={styles.sectionContainerOuter}
        >
          <div className={styles.sectionContainer}>
            <Header
              as="h4"
              inverted
              content={t('rootPage.footer.section1.header')}
              className={styles.header}
            />
            <Header
              as="h4"
              inverted
              content={t('rootPage.footer.section1.content')}
              className={styles.content}
            />
            <Divider hidden />
            <Button
              content={t('common.buttons.more')}
              className={globalStyles.primaryBtn}
              onClick={onAboutMoreClick}
            />
          </div>
        </Grid.Column>
        <Grid.Column
          width={5}
          textAlign="center"
          className={styles.sectionContainerOuter}
        >
          <div className={styles.sectionContainer}>
            <Header
              as="h4"
              inverted
              content={t('rootPage.footer.section3.header')}
              className={styles.header}
            />
            <Header
              as="h4"
              inverted
              content={t('rootPage.footer.section3.content')}
              className={styles.content}
            />
            <Divider hidden />
            <a href={'mailto:' + APP_EMAIL} className={styles.link}>
              <Button className={globalStyles.primaryBtn}>{APP_EMAIL}</Button>
            </a>
          </div>
        </Grid.Column>
        <Grid.Column
          width={5}
          textAlign="center"
          className={styles.sectionContainerOuter}
        >
          <div className={styles.sectionContainer}>
            <Header
              as="h4"
              inverted
              content={t('rootPage.footer.section2.header')}
              className={styles.header}
            />
            <Header
              as="h4"
              inverted
              content={t('rootPage.footer.section2.content')}
              className={styles.content}
            />
            <Divider hidden />
            <Image
              width="225px"
              height="58px"
              alt="stripe-logo"
              src={getAssetUrl('stripe-logo.png')}
              onClick={onDonationMoreClick}
              style={{ cursor: 'pointer' }}
            />
          </div>
        </Grid.Column>
      </Grid>
    </Segment>
  )
}

export default memo(Footer)
