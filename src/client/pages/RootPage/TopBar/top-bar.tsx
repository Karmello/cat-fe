import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Menu, Dropdown } from 'semantic-ui-react'

import { AccountStatus, X_AUTH_TOKEN } from 'atw-shared/utils'
import { State } from 'client/utils'
import { usePage, useStoreData, useLocalStorage } from 'client/hooks'

import styles from './top-bar.module.scss'

const TopBar = () => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { navigateTo } = usePage()
  const { setLoggedOut, isAccountFull } = useStoreData()
  const { removeItem } = useLocalStorage()

  const user = useSelector((state: State) => state.api.user)
  const accountStatus = useSelector((state: State) => state.app.accountStatus)
  const { DONATION_PAYMENT_LINK } = useSelector((state: State) => state.environment)

  const onDonationClick = () => window.open(DONATION_PAYMENT_LINK, '_blank')

  const getOnClickHandler = (path?: string) => {
    return path
      ? () =>
          navigateTo({
            path,
            query: path === '/profile' ? { _id: user._id.toString() } : null,
            blockIfReqOn: true,
          })
      : () => {
          removeItem(X_AUTH_TOKEN)
          setLoggedOut(dispatch)
          navigateTo({ path: '/auth', blockIfReqOn: true })
        }
  }

  return (
    <div className={styles.topBarContainer}>
      <Menu inverted stackable fluid className={styles.topBar}>
        <Menu.Item
          className={styles.menuItem}
          link
          header
          as="h3"
          onClick={getOnClickHandler('/home')}
        >
          {t('rootPage.topBar.appName')}
        </Menu.Item>
        <Menu.Menu>
          <Dropdown
            simple
            item
            text={t('rootPage.topBar.browse.label')}
            className={styles.dropdown}
          >
            <Dropdown.Menu className={styles.dropdownMenu}>
              <Dropdown.Item
                className={styles.dropdownItem}
                onClick={getOnClickHandler('/browse')}
              >
                <span>{t('rootPage.topBar.browse.items.all')}</span>
              </Dropdown.Item>
              <Dropdown.Item
                className={styles.dropdownItem}
                onClick={getOnClickHandler('/random')}
              >
                <span>{t('rootPage.topBar.browse.items.random')}</span>
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </Menu.Menu>
        <Menu.Item onClick={getOnClickHandler('/create')} className={styles.menuItem}>
          {t('rootPage.topBar.create')}
        </Menu.Item>
        <Menu.Menu position="right">
          <Dropdown
            simple
            item
            text={t('rootPage.topBar.menu.label')}
            className={styles.dropdown}
          >
            <Dropdown.Menu className={styles.dropdownMenu}>
              {accountStatus !== AccountStatus.UNKNOWN && (
                <>
                  <Dropdown.Item
                    className={styles.dropdownItem}
                    onClick={getOnClickHandler('/profile')}
                  >
                    <span>{t('rootPage.topBar.menu.items.profile')}</span>
                  </Dropdown.Item>
                  <Dropdown.Item
                    className={styles.dropdownItem}
                    onClick={getOnClickHandler('/settings')}
                  >
                    <span>{t('rootPage.topBar.menu.items.settings')}</span>
                  </Dropdown.Item>
                </>
              )}
              <Dropdown.Item
                className={styles.dropdownItem}
                onClick={getOnClickHandler('/about')}
              >
                <span>{t('rootPage.topBar.menu.items.about')}</span>
              </Dropdown.Item>
              {isAccountFull(accountStatus) && (
                <Dropdown.Item className={styles.dropdownItem} onClick={onDonationClick}>
                  <span>{t('rootPage.topBar.menu.items.donation')}</span>
                </Dropdown.Item>
              )}
              {accountStatus !== AccountStatus.UNKNOWN ? (
                <Dropdown.Item
                  className={styles.dropdownItem}
                  onClick={getOnClickHandler()}
                >
                  <span>{t('rootPage.topBar.menu.items.logout')}</span>
                </Dropdown.Item>
              ) : (
                <Dropdown.Item
                  className={styles.dropdownItem}
                  onClick={getOnClickHandler('/auth')}
                >
                  <span>{t('rootPage.topBar.menu.items.login')}</span>
                </Dropdown.Item>
              )}
            </Dropdown.Menu>
          </Dropdown>
        </Menu.Menu>
      </Menu>
    </div>
  )
}

export default TopBar
