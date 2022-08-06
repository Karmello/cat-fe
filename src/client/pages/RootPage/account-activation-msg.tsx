import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Message, Button, Icon, Divider } from 'semantic-ui-react'

import { IUser, AccountStatus } from 'atw-shared/utils'
import { getActivationLink } from 'client/http'

type Props = {
  user: IUser
  currentAccountStatus: AccountStatus
}

const AccountActivationMsg = ({ user, currentAccountStatus }: Props) => {
  const { t } = useTranslation()

  const [isLoading, setIsLoading] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    user && setDone(false)
  }, [user])

  const onClick = () => {
    setIsLoading(true)
    getActivationLink().then(
      () => {
        setIsLoading(false)
        setDone(true)
      },
      () => {
        setIsLoading(false)
        setDone(false)
      }
    )
  }

  if (!user || currentAccountStatus !== AccountStatus.CREATED) return null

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
            ``
            <div>
              <Button
                loading={isLoading}
                icon={done ? <Icon name="check circle outline" /> : undefined}
                content={
                  !done
                    ? t('rootPage.activationBox.buttons.send')
                    : t('rootPage.activationBox.buttons.sent')
                }
                onClick={onClick}
                disabled={isLoading || done}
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
