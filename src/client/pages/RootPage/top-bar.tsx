import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Menu, Dropdown } from 'semantic-ui-react'

import { AccountStatus, X_AUTH_TOKEN } from 'atw-shared/utils'
import { PageKey, FormName } from 'client/utils'
import { useStoreData, usePage, useLocalStorage } from 'client/hooks'

import {
  storeUser,
  storeAuthToken,
  resetQuestionsData,
  resetFormState,
  switchSettingsPageTab,
  setCurrentAccountStatus,
} from 'client/store/actions'

import styles from './styles.module.css'

const TopBar = () => {
  const { t } = useTranslation()
  const { navigateTo } = usePage()
  const dispatch = useDispatch()
  const { removeItem } = useLocalStorage()

  const {
    app: { currentPageKey, currentAccountStatus, error },
    environment: { DONATION_PAYMENT_LINK },
    api: { user },
  } = useStoreData()

  if (currentPageKey === PageKey.RootPage) return null

  const onDonationClick = () => window.open(DONATION_PAYMENT_LINK, '_blank')

  const getOnClickHandler = (pageKey?: PageKey) =>
    pageKey
      ? () =>
          navigateTo(
            pageKey,
            pageKey === PageKey.ProfilePage ? { _id: user._id.toString() } : null
          )
      : () => {
          removeItem(X_AUTH_TOKEN)
          dispatch(storeUser(null))
          dispatch(storeAuthToken(null))
          dispatch(resetQuestionsData())
          dispatch(resetFormState(FormName.BrowseQuestionsForm))
          dispatch(resetFormState(FormName.AuthenticationForm))
          dispatch(switchSettingsPageTab(1))
          dispatch(setCurrentAccountStatus(AccountStatus.UNKNOWN))
          navigateTo(PageKey.AuthPage)
        }

  const disabled =
    currentPageKey === PageKey.ErrorPage &&
    t('errorPage.errors', { returnObjects: true })[error].reload

  return (
    <Menu inverted fixed="top" style={{ paddingLeft: '1em', paddingRight: '1em' }}>
      <Menu.Item
        className={styles.appNameContainer}
        link
        header
        as="h3"
        onClick={getOnClickHandler(PageKey.HomePage)}
        disabled={disabled}
      >
        {t('rootPage.topBar.appName')}
      </Menu.Item>
      <Menu.Menu>
        <Dropdown item text={t('rootPage.topBar.browse.label')} disabled={disabled}>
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
      <Menu.Item
        onClick={getOnClickHandler(PageKey.CreateQuestionPage)}
        disabled={disabled}
      >
        {t('rootPage.topBar.create')}
      </Menu.Item>
      <Menu.Menu position="right">
        <Dropdown item text={t('rootPage.topBar.menu.label')} disabled={disabled}>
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
