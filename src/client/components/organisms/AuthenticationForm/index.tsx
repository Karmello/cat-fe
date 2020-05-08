import React from 'react'

import { ButtonGroup, Button } from '@material-ui/core'
import { CardLayout, UserAvatar, TextInput } from 'client/components'
import useGlobalStyles from 'client/styles'

import dict from './dictionary'

type TProps = {
  onSubmit: () => void
}

const AuthenticationForm = ({ onSubmit }: TProps) => {
  //
  const globalClasses = useGlobalStyles()

  return (
    <CardLayout
      AvatarComponent={<UserAvatar />}
      title={dict.title}
      subheader={dict.subheader}
      stretch
    >
      <div>
        <TextInput />
      </div>
      <div>
        <div className={globalClasses.rightAligned}>
          <ButtonGroup variant="contained" color="secondary">
            <Button onClick={onSubmit}>{dict.buttons.submit}</Button>
          </ButtonGroup>
        </div>
      </div>
    </CardLayout>
  )
}

export default AuthenticationForm
