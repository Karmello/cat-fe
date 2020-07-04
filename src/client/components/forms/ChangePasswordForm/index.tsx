import React from 'react'
import { reduxForm } from 'redux-form'
import { ButtonGroup, Button } from '@material-ui/core'

import { IUser } from 'shared/utils/index'
import { FormName, TChangePasswordFormValues, TFormProps } from 'utils/index'
import { FormLayout, CurrentUserAvatar, TextInput } from 'client/components/index'
import useGlobalStyles from 'client/styles'
import initialValues from './initialValues'
import dict from './dictionary'

type TProps = {
  initialValues?: IUser
  onSyncValidationSuccess: (stopSubmit: (errors: {}) => void) => void
  isLoading: boolean
}

const ChangePasswordForm = ({
  initialValues,
  onSyncValidationSuccess,
  isLoading,
  initialize,
  handleSubmit,
  change,
}: TProps & TFormProps) => {
  //
  const globalClasses = useGlobalStyles()

  const onSubmit = handleSubmit((values, dispatch, { stopSubmit }) =>
    onSyncValidationSuccess(stopSubmit)
  )

  return (
    <FormLayout
      AvatarComponent={<CurrentUserAvatar size="S" />}
      title={dict.title}
      subheader={dict.subheader}
      stretch
    >
      <div>
        <form>
          <TextInput name="currentPassword" label={dict.form.password.current} type="password" />
          <TextInput name="newPassword" label={dict.form.password.new} type="password" />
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

export default reduxForm<TChangePasswordFormValues, any, any>({
  form: FormName.ChangePasswordForm,
  initialValues,
  touchOnBlur: false,
})(ChangePasswordForm)
