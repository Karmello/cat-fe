import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Menu, Dropdown } from 'semantic-ui-react'

import { AccountStatus, X_AUTH_TOKEN } from 'atw-shared/utils'
import { State } from 'client/utils'
import { usePage, useStoreData, useLocalStorage } from 'client/hooks'

import styles from './styles.module.css'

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
    <div style={{ display: 'none' }} className={styles.topBar}>
      <div style={{ backgroundColor: 'black' }} className={styles.appNameMobile}>
        <Menu inverted>
          <Menu.Item
            position="right"
            link
            header
            as="h3"
            onClick={getOnClickHandler('/home')}
          >
            {t('rootPage.topBar.appName')}
          </Menu.Item>
        </Menu>
      </div>
      <div style={{ backgroundColor: 'black' }} className={styles.mainMenu}>
        <Menu inverted>
          <div className={styles.appName}>
            <Menu.Item link header as="h3" onClick={getOnClickHandler('/home')}>
              {t('rootPage.topBar.appName')}
            </Menu.Item>
          </div>
          <Menu.Menu>
            <Dropdown item text={t('rootPage.topBar.browse.label')}>
              <Dropdown.Menu>
                <Dropdown.Item onClick={getOnClickHandler('/browse')}>
                  {t('rootPage.topBar.browse.items.all')}
                </Dropdown.Item>
                <Dropdown.Item onClick={getOnClickHandler('/random')}>
                  {t('rootPage.topBar.browse.items.random')}
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Menu.Menu>
          <Menu.Item onClick={getOnClickHandler('/create')}>
            {t('rootPage.topBar.create')}
          </Menu.Item>
          <Menu.Menu position="right">
            <Dropdown item text={t('rootPage.topBar.menu.label')}>
              <Dropdown.Menu>
                {accountStatus !== AccountStatus.UNKNOWN && (
                  <>
                    <Dropdown.Item onClick={getOnClickHandler('/profile')}>
                      {t('rootPage.topBar.menu.items.profile')}
                    </Dropdown.Item>
                    <Dropdown.Item onClick={getOnClickHandler('/settings')}>
                      {t('rootPage.topBar.menu.items.settings')}
                    </Dropdown.Item>
                  </>
                )}
                {isAccountFull(accountStatus) && (
                  <Dropdown.Item onClick={onDonationClick}>
                    {t('rootPage.topBar.menu.items.donation')}
                  </Dropdown.Item>
                )}
                <Dropdown.Item onClick={getOnClickHandler('/about')}>
                  {t('rootPage.topBar.menu.items.about')}
                </Dropdown.Item>
                <Dropdown.Divider />
                {accountStatus !== AccountStatus.UNKNOWN ? (
                  <Dropdown.Item onClick={getOnClickHandler()}>
                    {t('rootPage.topBar.menu.items.logout')}
                  </Dropdown.Item>
                ) : (
                  <Dropdown.Item onClick={getOnClickHandler('/auth')}>
                    {t('rootPage.topBar.menu.items.login')}
                  </Dropdown.Item>
                )}
              </Dropdown.Menu>
            </Dropdown>
          </Menu.Menu>
        </Menu>
      </div>
    </div>
  )
}

export default TopBar
