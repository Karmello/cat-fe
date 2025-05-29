import { useTranslation } from 'react-i18next'

import {
  Image,
  Paragraph,
  Button,
  Divider,
  Footer as UIBBFooter,
  FlexContainer,
} from '@karmello/ui-bb'

import { APP_EMAIL, FB_FUN_PAGE } from 'client/utils'
import { getAssetUrl } from 'client/services'
import { usePage, useEnvContext } from 'client/hooks'

export const Footer = () => {
  const { t } = useTranslation('cat')
  const { navigateTo } = usePage()
  const { donationPaymentLink } = useEnvContext()

  const onAboutMoreClick = () => {
    navigateTo({ path: '/about' })
  }

  return (
    <UIBBFooter
      sections={[
        {
          heading: t('rootPage.footer.section1.header'),
          content: (
            <>
              <Paragraph size="s">{t('rootPage.footer.section1.content')}</Paragraph>
              <Divider hidden micro size="xxl" />
              <Button size="s" onClick={onAboutMoreClick}>
                {t('common.buttons.more')}
              </Button>
            </>
          ),
        },
        {
          heading: t('rootPage.footer.section2.header'),
          content: (
            <>
              <Paragraph size="s">{t('rootPage.footer.section2.content')}</Paragraph>
              <Divider hidden micro size="xxl" />
              <FlexContainer
                rowGapSize="xs"
                columnGapSize="xs"
                style={{ justifyContent: 'center' }}
              >
                <Button
                  size="s"
                  color="info"
                  icon={{ position: 'right', iconProps: { name: 'SHARE_SQUARE' } }}
                  onClick={() => window.open(FB_FUN_PAGE, '_blank')}
                >
                  {t('rootPage.footer.section3.fbBtn')}
                </Button>
                <Button
                  size="s"
                  color="info"
                  onClick={() => window.open('mailto:' + APP_EMAIL, '_blank')}
                >
                  {APP_EMAIL}
                </Button>
              </FlexContainer>
            </>
          ),
        },
        {
          heading: t('rootPage.footer.section3.header'),
          content: (
            <>
              <Paragraph size="s">{t('rootPage.footer.section3.content')}</Paragraph>
              <Divider hidden micro size="xxl" />
              <Image
                src={getAssetUrl('stripe-logo.png')}
                width="200"
                height="50px"
                alt="stripe-logo"
                onClick={() => window.open(donationPaymentLink, '_blank')}
                style={{ margin: '0 auto', borderRadius: '5%', cursor: 'pointer' }}
              />
            </>
          ),
        },
      ]}
      sectionMaxWidth="300px"
    />
  )
}
