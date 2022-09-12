import { useTranslation } from 'react-i18next'
import { Message, Button, Divider } from 'semantic-ui-react'

import { useGetActivationLink } from 'client/api'
import { useSnackBar } from 'client/hooks'
import { useStoreData } from 'client/hooks'
import { useSelector } from 'react-redux'
import { State } from 'client/utils'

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
        warning
        compact
        style={{ width: '100%' }}
        content={
          <div
            style={{
              display: 'flex',
              flexFlow: 'row wrap',
              justifyContent: 'space-evenly',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                flex: 1,
                whiteSpace: 'nowrap',
                textAlign: 'center',
                lineHeight: '50px',
                paddingRight: '15px',
              }}
            >
              {t('rootPage.activationBox.description')}
            </div>
            <div>
              <Button
                loading={isFetching}
                content={t('rootPage.activationBox.buttons.send')}
                onClick={onClick}
                disabled={isFetching}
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
