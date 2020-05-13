import React from 'react'
import { reduxForm } from 'redux-form'
import { ButtonGroup, Button } from '@material-ui/core'

import {
  USERNAME_MIN_LENGTH,
  USERNAME_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_MAX_LENGTH,
} from 'shared/utils/index'

import { CardLayout, UserAvatar, TextInput } from 'client/components'
import { FormName, TAuthenticationFormValues, TFormProps } from 'utils/index'
import useGlobalStyles from 'client/styles'

import initialValues from './initialValues'
import dict from './dictionary'

type TProps = {
  onValidationSuccess: () => void
}

const AuthenticationForm = ({ onValidationSuccess, reset, handleSubmit }: TProps & TFormProps) => {
  //
  const globalClasses = useGlobalStyles()
  const onSubmit = handleSubmit(() => onValidationSuccess())

  return (
    <CardLayout
      AvatarComponent={<UserAvatar />}
      title={dict.title}
      subheader={dict.subheader}
      stretch
    >
      <div>
        <form style={{ paddingTop: '25px', paddingBottom: '25px' }}>
          <TextInput
            name="username"
            label={dict.form.username.label}
            minLength={USERNAME_MIN_LENGTH}
            maxLength={USERNAME_MAX_LENGTH}
          />
          <TextInput
            name="password"
            label={dict.form.password.label}
            type="password"
            minLength={PASSWORD_MIN_LENGTH}
            maxLength={PASSWORD_MAX_LENGTH}
          />
        </form>
      </div>
      <div>
        <div className={globalClasses.rightAligned}>
          <ButtonGroup variant="contained" color="secondary">
            <Button onClick={reset}>{dict.buttons.reset}</Button>
            <Button onClick={onSubmit}>{dict.buttons.login}</Button>
          </ButtonGroup>
        </div>
      </div>
    </CardLayout>
  )
}

export default reduxForm<TAuthenticationFormValues, any, any>({
  form: FormName.AuthenticationForm,
  initialValues,
  touchOnBlur: false,
})(AuthenticationForm)
