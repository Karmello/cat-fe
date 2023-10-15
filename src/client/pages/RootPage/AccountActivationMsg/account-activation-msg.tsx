import { useTranslation } from 'react-i18next'
import { Message, Divider } from 'client/semantic-imports'
import classNames from 'classnames'

import { useGetActivationLink } from 'client/api'
import { displaySnackBar, getAccountStatus } from 'client/services'
import { isAccountConfirmed } from 'client/services'
import { useAppContext } from 'client/hooks'
import { AppButton } from 'client/ui-building-blocks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './account-activation-msg.module.scss'

const AccountActivationMsg = () => {
  const { t } = useTranslation()
  const { authUser } = useAppContext()

  const accountStatus = getAccountStatus(authUser)

  const { refetch: getActivationLink, isFetching } = useGetActivationLink({
    onSuccess: data => {
      if (data?.msg) {
        displaySnackBar(data.msg)
      }
    },
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const onClick = () => {
    getActivationLink()
  }

  if (!authUser || isAccountConfirmed(accountStatus)) return null

  return (
    <div className={styles.container}>
      <Message
        className={classNames(styles.message, globalStyles.message)}
        compact
        content={
          <div className={styles.messageContent}>
            <div>
              <p className={globalStyles.text}>
                {t('rootPage.activationBox.description')}
              </p>
            </div>
            <div>
              <AppButton
                variant="primary"
                text={t('rootPage.activationBox.buttons.send')}
                loading={isFetching}
                onClick={onClick}
              />
            </div>
          </div>
        }
      />
      <Divider section hidden />
    </div>
  )
}

export default AccountActivationMsg
