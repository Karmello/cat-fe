import { memo } from 'react'
import { useTranslation } from 'react-i18next'

import { APP_EMAIL, DEFAULT_THEME, Theme } from 'client/utils'
import { getAssetUrl, getLocalLastUserConfig } from 'client/services'
import { usePage, useEnvContext } from 'client/hooks'

import {
  AppButton,
  AppParagraph,
  AppHeader,
  AppSectionLayout,
  AppImage,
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
        <AppSectionLayout border inverted={currentTheme === Theme.light}>
          <div>
            <AppHeader
              text={t('rootPage.footer.section1.header')}
              centered
              color="light"
              size="small"
              decoration="underlined"
              marginBottom="small"
            />
            <AppParagraph
              text={t('rootPage.footer.section1.content')}
              color="light"
              size="small"
              marginBottom
            />
            <AppButton
              variant="dark"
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
              size="small"
              marginBottom="small"
            />
            <AppParagraph
              text={t('rootPage.footer.section2.content')}
              color="light"
              size="small"
              marginBottom
            />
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
              size="small"
              marginBottom="small"
            />
            <AppParagraph
              text={t('rootPage.footer.section3.content')}
              color="light"
              size="small"
              marginBottom
            />
            <AppImage
              src={getAssetUrl('stripe-logo.png')}
              width="225px"
              height="58px"
              alt="stripe-logo"
              onClick={onDonationMoreClick}
              centered
            />
            <AppDivider />
          </div>
        </AppSectionLayout>
      </div>
    </>
  )
}

export default memo(Footer)
