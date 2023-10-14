import { useTranslation } from 'react-i18next'
import classNames from 'classnames'

import { useAppContext } from 'client/hooks'
import { formatUsername } from 'client/helpers'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './auth-info.module.scss'

const AuthInfo = () => {
  const { t } = useTranslation()

  const { authUser } = useAppContext()

  return (
    <div className={classNames(globalStyles.centered, styles.authUserInfo)}>
      <p>
        {authUser
          ? t('rootPage.topBar.loggedInAs') + ' ' + formatUsername(authUser.username)
          : t('rootPage.topBar.loggedOut')}
      </p>
    </div>
  )
}

export default AuthInfo
