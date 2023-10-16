import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, Dropdown } from 'client/semantic-imports'

import { AccountStatus, Filter } from 'atw-shared/utils'
import { useAppContext, useModalDialogContext, usePage } from 'client/hooks'

import {
  removeLocalAuthUser,
  killUserSocket,
  killQuestionSocket,
  getAccountStatus,
} from 'client/services'

import styles from './top-bar.module.scss'
import { AppHeader } from 'client/ui-building-blocks'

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
    <div className={styles.topBarContainer}>
      <Menu inverted fluid className={styles.topBar} size="large">
        <Menu.Item
          className={styles.menuItem}
          link
          as="h4"
          onClick={getOnClickHandler('/home')}
        >
          <div className={styles.appName}>
            <AppHeader text={t('rootPage.topBar.appName')} color="highlighted" />
          </div>
          <div className={styles.appNameShort}>
            <AppHeader text={t('rootPage.topBar.appNameShort')} color="highlighted" />
          </div>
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
                onClick={getOnClickHandler('/random')}
              >
                <span>{t('rootPage.topBar.browse.items.random')}</span>
              </Dropdown.Item>
              <Dropdown.Item
                className={styles.dropdownItem}
                onClick={getOnClickHandler('/browse')}
              >
                <span>{t('rootPage.topBar.browse.items.all')}</span>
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
  )
}

export default TopBar
