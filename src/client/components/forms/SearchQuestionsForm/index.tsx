import React from 'react'
import { reduxForm } from 'redux-form'
import { ButtonGroup, Button, Paper } from '@material-ui/core'

import {
  SEARCH_QUESTION_INPUT_MIN_LENGTH,
  SEARCH_QUESTION_INPUT_MAX_LENGTH,
} from 'shared/utils/index'

import { FormName, TSearchQuestionsFormValues, TFormProps } from 'utils/index'
import { FormLayout, TextInput, TextAvatar } from 'client/components'
import { searchQuestionsRequest } from 'client/http/index'
import useGlobalStyles from 'client/styles'
import initialValues from './initialValues'
import dict from './dictionary'

type TProps = {
  onSyncValidationSuccess: (stopSubmit: (errors: {}) => void) => void
  isLoading: boolean
  onRequestDone: () => void
}

const SearchQuestionsForm = ({
  onSyncValidationSuccess,
  isLoading,
  onRequestDone,
  initialize,
  handleSubmit,
}: TProps & TFormProps) => {
  //
  const globalClasses = useGlobalStyles()

  const onSubmit = handleSubmit((values, dispatch, { stopSubmit }) =>
    searchQuestionsRequest(1).then(
      res => onRequestDone(),
      err => {
        onSyncValidationSuccess(stopSubmit)
        onRequestDone()
      }
    )
  )

  return (
    <Paper>
      <FormLayout
        AvatarComponent={<TextAvatar text="S" bgColor="LIGHT_GREEN" />}
        title={dict.title}
        subheader={dict.subheader}
        stretch
      >
        <div>
          <form>
            <TextInput
              name="keywords"
              label={dict.form.keywords.label}
              minLength={SEARCH_QUESTION_INPUT_MIN_LENGTH}
              maxLength={SEARCH_QUESTION_INPUT_MAX_LENGTH}
              allowSpecialChars={true}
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
    </Paper>
  )
}

export default reduxForm<TSearchQuestionsFormValues, any, any>({
  form: FormName.SaveUserForm,
  initialValues,
  touchOnBlur: false,
})(SearchQuestionsForm)
