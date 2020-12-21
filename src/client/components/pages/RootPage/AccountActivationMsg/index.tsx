import React, { useState } from 'react'
import { Message, Button, Icon } from 'semantic-ui-react'

import { getActivationLink } from 'client/http/index'
import dict from 'dictionary/index'

export default ({ user }) => {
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
    <Message
      error
      icon="mail"
      size="tiny"
      content={() => (
        <>
          {dict.rootPage.activationBox.description}
          <Button
            size="small"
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
  )
}
