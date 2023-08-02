import { useTranslation } from 'react-i18next'
import { Message, Button, Divider, Header } from 'semantic-ui-react'
import classNames from 'classnames'

import { useGetActivationLink } from 'client/api'
import { useSnackBar } from 'client/hooks'
import { useStoreData } from 'client/hooks'
import { useSelector } from 'react-redux'
import { State } from 'client/utils'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './account-activation-msg.module.scss'

const AccountActivationMsg = () => {
  const { displaySnackBar } = useSnackBar()
  const { t } = useTranslation()
  const { isAccountConfirmed } = useStoreData()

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

  const user = useSelector((state: State) => state.api.user)
  const { accountStatus } = useSelector((state: State) => state.app)

  const onClick = () => {
    getActivationLink()
  }

  if (!user || isAccountConfirmed(accountStatus)) return null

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
