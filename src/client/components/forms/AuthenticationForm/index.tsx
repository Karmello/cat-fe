import React from 'react'
import { reduxForm } from 'redux-form'
import { Avatar, ButtonGroup, Button } from '@material-ui/core'

import { FormLayout, TextInput, IconParagraph } from 'client/components'
import { FormName, TAuthenticationFormValues, TFormProps } from 'utils/index'
import useGlobalStyles from 'client/styles'

import initialValues from './initialValues'
import dict from './dictionary'

type TProps = {
  onSyncValidationSuccess: () => void
  errMsg: string
  clearErrMsg: () => void
}

const AuthenticationForm = ({
  onSyncValidationSuccess,
  errMsg,
  clearErrMsg,
  initialize,
  handleSubmit,
}: TProps & TFormProps) => {
  //
  const globalClasses = useGlobalStyles()
  const onSubmit = handleSubmit(() => onSyncValidationSuccess())
  const onReset = () => {
    clearErrMsg()
    initialize(initialValues)
  }

  return (
    <FormLayout AvatarComponent={<Avatar />} title={dict.title} subheader={dict.subheader} stretch>
      <div>
        <form>
          <TextInput name="username" label={dict.form.username.label} allowSpecialChars />
          <TextInput
            name="password"
            label={dict.form.password.label}
            type="password"
            allowSpecialChars
          />
          {errMsg && <IconParagraph text={errMsg} />}
        </form>
      </div>
      <div>
        <div className={globalClasses.rightAligned}>
          <ButtonGroup variant="contained" color="secondary">
            <Button onClick={onReset}>{dict.buttons.reset}</Button>
            <Button onClick={onSubmit}>{dict.buttons.login}</Button>
          </ButtonGroup>
        </div>
      </div>
    </FormLayout>
  )
}

export default reduxForm<TAuthenticationFormValues, any, any>({
  form: FormName.AuthenticationForm,
  initialValues,
  touchOnBlur: false,
})(AuthenticationForm)
