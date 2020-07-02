import React from 'react'
import { reduxForm } from 'redux-form'
import moment from 'moment/moment'
import { Avatar, ButtonGroup, Button, Box } from '@material-ui/core'

import {
  USERNAME_MIN_LENGTH,
  USERNAME_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_MAX_LENGTH,
  USER_MIN_AGE,
  DOB_FORMAT_PATTERN,
  COUNTRIES,
  IUser,
} from 'shared/utils/index'

import { FormName, TSaveUserFormValues, TFormProps } from 'utils/index'

import { FormLayout, TextInput, AutoComplete, DateInput, ImageLoader } from 'client/components'
import { getUserAvatarUrl } from 'client/helpers'
import useGlobalStyles from 'client/styles'
import initialValues from './initialValues'
import getDict from './dictionary'

type TProps = {
  isNew: boolean
  initialValues?: IUser
  onSyncValidationSuccess: (stopSubmit: (errors: {}) => void) => void
  isLoading: boolean
}

const SaveUserForm = ({
  isNew,
  initialValues,
  onSyncValidationSuccess,
  isLoading,
  initialize,
  handleSubmit,
  change,
}: TProps & TFormProps) => {
  //
  const dict = getDict(isNew)
  const globalClasses = useGlobalStyles()

  const onSubmit = handleSubmit((values, dispatch, { stopSubmit }) =>
    onSyncValidationSuccess(stopSubmit)
  )

  return (
    <FormLayout
      AvatarComponent={
        isNew ? <Avatar /> : <ImageLoader size="S" src={getUserAvatarUrl(initialValues._id)} />
      }
      title={dict.title}
      subheader={dict.subheader}
      stretch
    >
      <div>
        <form>
          <TextInput name="email" type="email" label={dict.form.email.label} disabled={isLoading} />
          <TextInput
            name="username"
            label={dict.form.username.label}
            minLength={USERNAME_MIN_LENGTH}
            maxLength={USERNAME_MAX_LENGTH}
            disabled={isLoading}
          />
          {isNew && (
            <TextInput
              name="password"
              label={dict.form.password.label}
              type="password"
              minLength={PASSWORD_MIN_LENGTH}
              maxLength={PASSWORD_MAX_LENGTH}
              disabled={isLoading}
            />
          )}
          <Box mt={3} mb={3}>
            <DateInput
              name="dateOfBirth"
              label={dict.form.dateOfBirth.label}
              change={change}
              maxDate={moment().add(-USER_MIN_AGE, 'years').format(DOB_FORMAT_PATTERN)}
              disabled={isLoading}
            />
          </Box>
          <AutoComplete
            name="country"
            label={dict.form.country.label}
            data={COUNTRIES}
            change={change}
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

export default reduxForm<TSaveUserFormValues, any, any>({
  form: FormName.SaveUserForm,
  initialValues,
  touchOnBlur: false,
})(SaveUserForm)
