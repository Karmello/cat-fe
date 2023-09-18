import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, Dropdown, Header } from 'client/semantic-imports'
import classNames from 'classnames'

import { AccountStatus, Filter } from 'atw-shared/utils'
import { useAppContext, useModalDialogContext, usePage } from 'client/hooks'
import { formatUsername } from 'client/helpers'

import {
  removeLocalAuthUser,
  killUserSocket,
  killQuestionSocket,
  getAccountStatus,
} from 'client/services'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './top-bar.module.scss'

const TopBar = () => {
  const { pathname, search } = useLocation()
  const { t } = useTranslation()
  const { navigateTo } = usePage()

  const {
    authUser,
    setAuthUser,
    setRedirectQuestionId,
    setSettingsPageState,
    setBrowseQuestionsPageState,
  } = useAppContext()

  const accountStatus = getAccountStatus(authUser)

  const { closeAllModals } = useModalDialogContext()

  const getOnClickHandler = (path: string) => {
    if (path === '/auth' && pathname === '/question') {
      setRedirectQuestionId(search.split('=')[1])
    }
    return () => {
      navigateTo({
        path,
        query: path === '/profile' ? { _id: authUser._id.toString() } : null,
      })
    }
  }

  const onLogoutClick = () => {
    killUserSocket()
    killQuestionSocket()
    removeLocalAuthUser()
    setSettingsPageState({ tabNo: 1 })
    setBrowseQuestionsPageState(state => ({
      ...state,
      tabKey: Filter.All,
      user: null,
      categories: [],
      search: '',
      pageNo: 1,
    }))
    setAuthUser(null)
    closeAllModals()
    navigateTo({ path: '/auth' })
  }

  return (
    <>
      <div className={styles.topBarContainer}>
        <Menu inverted fluid className={styles.topBar}>
          <Menu.Item
            className={styles.menuItem}
            link
            header
            as="h6"
            onClick={getOnClickHandler('/home')}
          >
            <span className={styles.appName}>{t('rootPage.topBar.appName')}</span>
            <span className={styles.appNameShort}>
              {t('rootPage.topBar.appNameShort')}
            </span>
          </Menu.Item>
          <Menu.Item onClick={getOnClickHandler('/create')} className={styles.menuItem}>
            {t('rootPage.topBar.create')}
          </Menu.Item>
          <Menu.Menu>
            <Dropdown
              simple
              item
              text={t('rootPage.topBar.browse.label')}
              className={styles.dropdown}
              aria-label="browse"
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
          <Menu.Menu position="right">
            <Dropdown
              simple
              item
              text={t('rootPage.topBar.menu.label')}
              className={styles.dropdown}
              aria-label="account"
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
                {accountStatus !== AccountStatus.UNKNOWN ? (
                  <Dropdown.Item className={styles.dropdownItem} onClick={onLogoutClick}>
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
      <div className={classNames(globalStyles.centered, styles.authUserInfo)}>
        <Header.Content>
          {authUser
            ? t('rootPage.topBar.loggedInAs') + ' ' + formatUsername(authUser.username)
            : t('rootPage.topBar.loggedOut')}
        </Header.Content>
      </div>
    </>
  )
}

export default TopBar
