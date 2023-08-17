import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Message, Button, Divider, Header } from 'semantic-ui-react'
import classNames from 'classnames'

import { useGetActivationLink } from 'client/api'
import { displaySnackBar } from 'client/services'
import { isAccountConfirmed } from 'client/services'
import { State } from 'client/utils'
import { useAppContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './account-activation-msg.module.scss'

const AccountActivationMsg = () => {
  const { t } = useTranslation()
  const { authUser } = useAppContext()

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

  const { accountStatus } = useSelector((state: State) => state.app)

  const onClick = () => {
    getActivationLink()
  }

  if (!authUser || isAccountConfirmed(accountStatus)) return null

  return (
    <>
      <Message
        className={classNames(styles.message, globalStyles.message)}
        compact
        content={
          <div className={styles.messageContent}>
            <div>
              <Header className={globalStyles.text} as="h4">
                {t('rootPage.activationBox.description')}
              </Header>
            </div>
            <div>
              <Button
                className={globalStyles.primaryBtn}
                loading={isFetching}
                content={t('rootPage.activationBox.buttons.send')}
                onClick={onClick}
              />
            </div>
          </div>
        }
      />
      <Divider section hidden />
    </>
  )
}

export default AccountActivationMsg
