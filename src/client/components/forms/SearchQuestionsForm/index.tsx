import React from 'react'
import { reduxForm } from 'redux-form'
import { ButtonGroup, Button, Paper } from '@material-ui/core'

import { FormName, TSearchQuestionsFormValues, TFormProps } from 'utils/index'
import { FormLayout, TextInput, TextAvatar } from 'client/components'
import { searchQuestionsRequest } from 'client/http/index'
import useGlobalStyles from 'client/styles'
import initialValues from './initialValues'
import dict from './dictionary'

type TProps = {
  onSyncValidationSuccess: (stopSubmit: (errors: {}) => void) => void
  isLoading: boolean
}

const SearchQuestionsForm = ({
  onSyncValidationSuccess,
  isLoading,
  initialize,
  handleSubmit,
}: TProps & TFormProps) => {
  //
  const globalClasses = useGlobalStyles()

  const onSubmit = handleSubmit((values, dispatch, { stopSubmit }) =>
    searchQuestionsRequest(1).then(
      res => console.log(res),
      err => {
        console.log(err)
        onSyncValidationSuccess(stopSubmit)
      }
    )
  )

  return (
    <div style={{ width: '700px', maxWidth: '100%' }}>
      <Paper>
        <FormLayout
          AvatarComponent={<TextAvatar text="S" bgColor="LIGHT_GREEN" />}
          title={dict.title}
          subheader={dict.subheader}
          stretch
        >
          <div>
            <form>
              <TextInput name="keywords" label={dict.form.keywords.label} disabled={isLoading} />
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
      </Paper>
    </div>
  )
}

export default reduxForm<TSearchQuestionsFormValues, any, any>({
  form: FormName.SaveUserForm,
  initialValues,
  touchOnBlur: false,
})(SearchQuestionsForm)
