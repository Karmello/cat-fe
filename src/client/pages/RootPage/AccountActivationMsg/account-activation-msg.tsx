import { useTranslation } from 'react-i18next'
import { Message, Divider } from 'client/semantic-imports'

import { useGetActivationLink } from 'client/api'
import { displaySnackBar, getAccountStatus } from 'client/services'
import { isAccountConfirmed } from 'client/services'
import { useAppContext } from 'client/hooks'
import { AppButton, AppParagraph } from 'client/ui-building-blocks'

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
        className={styles.message}
        compact
        content={
          <div className={styles.messageContent}>
            <div>
              <AppParagraph text={t('rootPage.activationBox.description')} />
            </div>
            <div>
              <AppButton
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
