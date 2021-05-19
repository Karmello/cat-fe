import React, { useState } from 'react'
import { Message, Button, Icon, Divider } from 'semantic-ui-react'

import { IUser } from 'shared/utils/index'
import { MyDivider } from 'client/components/index'
import { getActivationLink } from 'client/http/index'
import dict from 'dictionary/index'

type TProps = {
  user: IUser
}

export default ({ user }: TProps) => {
  //
  const [isLoading, setIsLoading] = useState(false)
  const [done, setDone] = useState(false)

  const onClick = () => {
    setIsLoading(true)
    getActivationLink().then(
      res => {
        setIsLoading(false)
        setDone(true)
      },
      err => {
        setIsLoading(false)
        setDone(false)
      }
    )
  }

  if (!user || user.active) return null

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <Message
        error
        icon="mail"
        content={() => (
          <>
            {dict.rootPage.activationBox.description}
            <MyDivider />
            <Button
              floated="right"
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
          </>
        )}
      />
      <Divider section hidden />
    </div>
  )
}
