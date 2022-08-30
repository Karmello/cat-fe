import { useTranslation } from 'react-i18next'
import { Menu, Dropdown } from 'semantic-ui-react'

import { AccountStatus } from 'atw-shared/utils'
import { PageKey } from 'client/utils'
import { useStoreData, usePage } from 'client/hooks'

import styles from './styles.module.css'
import { setLoggedOut } from 'client/hooks/useStoreData'

const TopBar = () => {
  const { t } = useTranslation()
  const { navigateTo } = usePage()

  const {
    app: { currentAccountStatus },
    environment: { DONATION_PAYMENT_LINK },
    api: { user },
  } = useStoreData()

  const onDonationClick = () => window.open(DONATION_PAYMENT_LINK, '_blank')

  const getOnClickHandler = (pageKey?: PageKey) => {
    return pageKey
      ? () =>
          navigateTo(
            pageKey,
            pageKey === PageKey.ProfilePage ? { _id: user._id.toString() } : null
          )
      : () => {
          setLoggedOut()
          navigateTo(PageKey.AuthPage)
        }
  }

  return (
    <Menu inverted fixed="top" style={{ paddingLeft: '1em', paddingRight: '1em' }}>
      <Menu.Item
        className={styles.appNameContainer}
        link
        header
        as="h3"
        onClick={getOnClickHandler(PageKey.HomePage)}
      >
        {t('rootPage.topBar.appName')}
      </Menu.Item>
      <Menu.Menu>
        <Dropdown item text={t('rootPage.topBar.browse.label')}>
          <Dropdown.Menu>
            <Dropdown.Item onClick={getOnClickHandler(PageKey.BrowseQuestionsPage)}>
              {t('rootPage.topBar.browse.items.all')}
            </Dropdown.Item>
            <Dropdown.Item onClick={getOnClickHandler(PageKey.RandomQuestionPage)}>
              {t('rootPage.topBar.browse.items.random')}
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </Menu.Menu>
      <Menu.Item onClick={getOnClickHandler(PageKey.CreateQuestionPage)}>
        {t('rootPage.topBar.create')}
      </Menu.Item>
      <Menu.Menu position="right">
        <Dropdown item text={t('rootPage.topBar.menu.label')}>
          <Dropdown.Menu>
            {currentAccountStatus !== AccountStatus.UNKNOWN && (
              <>
                <Dropdown.Item onClick={getOnClickHandler(PageKey.ProfilePage)}>
                  {t('rootPage.topBar.menu.items.profile')}
                </Dropdown.Item>
                <Dropdown.Item onClick={getOnClickHandler(PageKey.SettingsPage)}>
                  {t('rootPage.topBar.menu.items.settings')}
                </Dropdown.Item>
              </>
            )}
            {currentAccountStatus === AccountStatus.PAID && (
              <Dropdown.Item onClick={onDonationClick}>
                {t('rootPage.topBar.menu.items.donation')}
              </Dropdown.Item>
            )}
            <Dropdown.Item onClick={getOnClickHandler(PageKey.AboutPage)}>
              {t('rootPage.topBar.menu.items.about')}
            </Dropdown.Item>
            <Dropdown.Divider />
            {currentAccountStatus !== AccountStatus.UNKNOWN ? (
              <Dropdown.Item onClick={getOnClickHandler()}>
                {t('rootPage.topBar.menu.items.logout')}
              </Dropdown.Item>
            ) : (
              <Dropdown.Item onClick={getOnClickHandler(PageKey.AuthPage)}>
                {t('rootPage.topBar.menu.items.login')}
              </Dropdown.Item>
            )}
          </Dropdown.Menu>
        </Dropdown>
      </Menu.Menu>
    </Menu>
  )
}

export default TopBar
