import React from 'react'
import { reduxForm } from 'redux-form'
import { ButtonGroup, Button } from '@material-ui/core'

import { IUser } from 'shared/utils/index'
import { FormName, TUpdatePasswordFormValues, TFormProps } from 'utils/index'
import { FormLayout, UserAvatar, TextInput } from 'client/components/index'
import useGlobalStyles from 'client/styles'
import initialValues from './initialValues'
import dict from './dictionary'

type TProps = {
  initialValues?: IUser
  onSyncValidationSuccess: (stopSubmit: (errors: {}) => void) => void
  isLoading: boolean
}

const UpdatePasswordForm = ({
  initialValues,
  onSyncValidationSuccess,
  isLoading,
  initialize,
  handleSubmit,
}: TProps & TFormProps) => {
  //
  const globalClasses = useGlobalStyles()

  const onSubmit = handleSubmit((values, dispatch, { stopSubmit }) =>
    onSyncValidationSuccess(stopSubmit)
  )

  return (
    <FormLayout
      AvatarComponent={<UserAvatar size="S" />}
      title={dict.title}
      subheader={dict.subheader}
      stretch
    >
      <div>
        <form>
          <TextInput
            name="currentPassword"
            label={dict.form.password.current}
            type="password"
            disabled={isLoading}
          />
          <TextInput
            name="newPassword"
            label={dict.form.password.new}
            type="password"
            disabled={isLoading}
          />
        </form>
      </div>
      <div>
        <div className={globalClasses.rightAligned}>
          <ButtonGroup variant="contained" color="secondary">
            <Button onClick={() => initialize(initialValues)}>{dict.buttons.reset}</Button>
            <Button onClick={onSubmit}>{dict.buttons.submit}</Button>
          </ButtonGroup>
        </div>
      </div>
    </FormLayout>
  )
}

export default reduxForm<TUpdatePasswordFormValues, any, any>({
  form: FormName.UpdatePasswordForm,
  initialValues,
  touchOnBlur: false,
})(UpdatePasswordForm)
