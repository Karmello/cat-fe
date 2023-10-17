import { memo } from 'react'
import { useTranslation } from 'react-i18next'

import { Image } from 'client/semantic-imports'
import { APP_EMAIL, DEFAULT_THEME, Theme } from 'client/utils'
import { getAssetUrl, getLocalLastUserConfig } from 'client/services'
import { usePage, useEnvContext } from 'client/hooks'

import {
  AppButton,
  AppParagraph,
  AppHeader,
  AppDividedLayout,
  AppDivider,
} from 'client/ui-building-blocks'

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

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <>
      <div data-testid="footer" className={styles.footer}>
        <AppDividedLayout border inverted={currentTheme === Theme.light}>
          <div>
            <AppHeader
              text={t('rootPage.footer.section1.header')}
              centered
              color="light"
              decoration="underlined"
            />
            <AppDivider size="small" />
            <AppParagraph
              text={t('rootPage.footer.section1.content')}
              color="light"
              size="small"
            />
            <AppDivider />
            <AppButton
              variant="transparent"
              text={t('common.buttons.more')}
              centered
              size="small"
              onClick={onAboutMoreClick}
            />
            <AppDivider />
          </div>
          <div>
            <AppHeader
              text={t('rootPage.footer.section2.header')}
              centered
              decoration="underlined"
              color="light"
            />
            <AppDivider size="small" />
            <AppParagraph
              text={t('rootPage.footer.section2.content')}
              color="light"
              size="small"
            />
            <AppDivider />
            <AppButton
              text={APP_EMAIL}
              centered
              size="small"
              href={'mailto:' + APP_EMAIL}
            />
            <AppDivider />
          </div>
          <div>
            <AppHeader
              text={t('rootPage.footer.section3.header')}
              centered
              decoration="underlined"
              color="light"
            />
            <AppDivider size="small" />
            <AppParagraph
              text={t('rootPage.footer.section3.content')}
              color="light"
              size="small"
            />
            <AppDivider />
            <Image
              width="225px"
              height="58px"
              alt="stripe-logo"
              src={getAssetUrl('stripe-logo.png')}
              onClick={onDonationMoreClick}
              style={{ cursor: 'pointer' }}
            />
            <AppDivider />
          </div>
        </AppDividedLayout>
      </div>
    </>
  )
}

export default memo(Footer)
