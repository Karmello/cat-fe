import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Message, Button, Icon, Divider } from 'semantic-ui-react'

import { AccountStatus } from 'atw-shared/utils'
import { useGetActivationLink } from 'client/api'
import { useStoreData } from 'client/hooks'

const AccountActivationMsg = () => {
  const { t } = useTranslation()
  const { refetch: getActivationLink, isFetching } = useGetActivationLink()

  const {
    api: { user },
    app: { accountStatus },
  } = useStoreData()

  const [done, setDone] = useState(false)

  useEffect(() => {
    user && setDone(false)
  }, [user])

  const onClick = () => {
    getActivationLink().then(
      () => {
        setDone(true)
      },
      () => {
        setDone(false)
      }
    )
  }

  if (!user || accountStatus !== AccountStatus.CREATED) return null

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
                icon={done ? <Icon name="check circle outline" /> : undefined}
                content={
                  !done
                    ? t('rootPage.activationBox.buttons.send')
                    : t('rootPage.activationBox.buttons.sent')
                }
                onClick={onClick}
                disabled={isFetching || done}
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
