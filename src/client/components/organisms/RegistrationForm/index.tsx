import React from 'react'
import { reduxForm } from 'redux-form'
import moment from 'moment/moment'
import { ButtonGroup, Button, Box } from '@material-ui/core'

import {
  USERNAME_MIN_LENGTH,
  USERNAME_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_MAX_LENGTH,
  USER_MIN_AGE,
} from 'shared/utils/index'

import {
  FormName,
  TRegistrationFormValues,
  TFormProps,
  COUNTRIES,
  DATE_FORMAT_PATTERN,
} from 'utils/index'

import { FormLayout, UserAvatar, TextInput, AutoComplete, DateInput } from 'client/components'
import useGlobalStyles from 'client/styles'
import initialValues from './initialValues'
import dict from './dictionary'

type TProps = {
  onValidationSuccess: () => void
}

const RegistrationForm = ({
  onValidationSuccess,
  initialize,
  handleSubmit,
  change,
}: TProps & TFormProps) => {
  //
  const globalClasses = useGlobalStyles()
  const onSubmit = handleSubmit(() => onValidationSuccess())

  return (
    <FormLayout
      AvatarComponent={<UserAvatar />}
      title={dict.title}
      subheader={dict.subheader}
      stretch
    >
      <div>
        <form>
          <TextInput name="email" type="email" label={dict.form.email.label} />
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
          <Box mt={3} mb={3}>
            <DateInput
              name="dateOfBirth"
              label={dict.form.dateOfBirth.label}
              change={change}
              maxDate={moment().add(-USER_MIN_AGE, 'years').format(DATE_FORMAT_PATTERN)}
            />
          </Box>
          <AutoComplete
            name="country"
            label={dict.form.country.label}
            data={COUNTRIES}
            change={change}
          />
        </form>
      </div>
      <div>
        <div className={globalClasses.rightAligned}>
          <ButtonGroup variant="contained" color="secondary">
            <Button onClick={() => initialize(initialValues)}>{dict.buttons.reset}</Button>
            <Button onClick={onSubmit}>{dict.buttons.register}</Button>
          </ButtonGroup>
        </div>
      </div>
    </FormLayout>
  )
}

export default reduxForm<TRegistrationFormValues, any, any>({
  form: FormName.RegistrationForm,
  initialValues,
  touchOnBlur: false,
})(RegistrationForm)
