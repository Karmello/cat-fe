import React from 'react'
import { connect } from 'react-redux'
import { reduxForm } from 'redux-form'
import { ButtonGroup, Button, Box } from '@material-ui/core'

import { CardLayout, UserAvatar, TextInput, AutoComplete, DateInput } from 'client/components'
import { FormName, TRegistrationFormValues, TFormProps, TStore, COUNTRIES } from 'utils/index'
import useGlobalStyles from 'client/styles'
import initialValues from './initialValues'
import dict from './dictionary'

type TProps = {
  onValidationSuccess: () => void
  formValues: {}
}

const RegistrationForm = ({
  onValidationSuccess,
  reset,
  handleSubmit,
  change,
  formValues,
}: TProps & TFormProps) => {
  //
  const globalClasses = useGlobalStyles()
  const onSubmit = handleSubmit(() => onValidationSuccess())

  return (
    <Box mb={25}>
      <CardLayout
        AvatarComponent={<UserAvatar />}
        title={dict.title}
        subheader={dict.subheader}
        stretch
      >
        <div>
          <form>
            <TextInput name="email" label={dict.form.email.label} />
            <TextInput name="username" label={dict.form.username.label} />
            <TextInput name="password" label={dict.form.password.label} type="password" />
            <Box mt={6} mb={3}>
              <DateInput
                name="dateOfBirth"
                label={dict.form.dateOfBirth.label}
                change={change}
                formValues={formValues}
              />
            </Box>
            <Box mb={5}>
              <AutoComplete
                name="country"
                label={dict.form.country.label}
                data={COUNTRIES}
                change={change}
              />
            </Box>
          </form>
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
    </Box>
  )
}

export default reduxForm<TRegistrationFormValues, any, any>({
  form: FormName.RegistrationForm,
  initialValues,
  touchOnBlur: false,
})(
  connect((store: TStore) => ({
    formValues: store.form[FormName.RegistrationForm].values,
  }))(RegistrationForm)
)
