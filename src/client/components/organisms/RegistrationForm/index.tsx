import React from 'react'
import { reduxForm } from 'redux-form'

import { ButtonGroup, Button } from '@material-ui/core'
import { CardLayout, UserAvatar, TextInput } from 'client/components'
import { FormName, TRegistrationFormValues, TFormProps } from 'utils/index'
import useGlobalStyles from 'client/styles'

import initialValues from './initialValues'
import dict from './dictionary'

type TProps = {
  onSubmit: () => void
}

const RegistrationForm = ({ onSubmit, reset }: TProps & TFormProps) => {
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
        <TextInput name="email" label={dict.form.email.label} />
        <TextInput name="username" label={dict.form.username.label} />
        <TextInput name="password" label={dict.form.password.label} />
        <TextInput name="dateOfBirth" label={dict.form.dateOfBirth.label} />
        <TextInput name="country" label={dict.form.country.label} />
      </div>
      <div>
        <div className={globalClasses.rightAligned}>
          <ButtonGroup variant="contained" color="secondary">
            <Button onClick={reset}>{dict.buttons.reset}</Button>
            <Button onClick={onSubmit}>{dict.buttons.register}</Button>
          </ButtonGroup>
        </div>
      </div>
    </CardLayout>
  )
}

export default reduxForm<TRegistrationFormValues, any, any>({
  form: FormName.RegistrationForm,
  initialValues,
  touchOnBlur: false,
})(RegistrationForm)
