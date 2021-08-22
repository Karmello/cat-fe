import React, { useEffect, useState } from 'react'
import { Message, Button, Icon, Divider } from 'semantic-ui-react'

import { IUser } from 'shared/utils/index'
import { AccountStatus } from 'utils/index'
import { getActivationLink } from 'client/http/index'
import dict from 'dictionary/index'

type TProps = {
  user: IUser
  currentAccountStatus: AccountStatus
}

export default ({ user, currentAccountStatus }: TProps) => {
  //
  const [isLoading, setIsLoading] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => user && setDone(false), [user])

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
    <div style={{ textAlign: 'center' }}>
      <Message
        error
        compact
        content={
          <div
            style={{
              display: 'flex',
              flexFlow: 'row wrap',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <div style={{ whiteSpace: 'nowrap', margin: '5px 15px 5px 15px' }}>
              {dict.rootPage.activationBox.description}
            </div>
            <div>
              <Button
                loading={isLoading}
                icon={done ? <Icon name="check circle outline" /> : undefined}
                content={
                  !done
                    ? dict.rootPage.activationBox.buttons.send
                    : dict.rootPage.activationBox.buttons.sent
                }
                onClick={onClick}
                disabled={isLoading || done}
              />
            </div>
          </div>
        }
      />
      <Divider section hidden />
    </div>
  )
}
