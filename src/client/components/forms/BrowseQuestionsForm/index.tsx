import React from 'react'
import { reduxForm } from 'redux-form'
import { ButtonGroup, Button, Paper, Box } from '@material-ui/core'

import { QUESTION_KEYWORDS_MAX_LENGTH } from 'shared/utils/index'
import { FormName, TBrowseQuestionsFormValues, TFormProps } from 'utils/index'
import { FormLayout, TextInput, TextAvatar, SelectControl } from 'client/components/index'
import useGlobalStyles from 'client/styles'
import initialValues from './initialValues'
import dict from './dictionary'

type TProps = {
  onSyncValidationSuccess: (values) => void
  makeRequest: () => void
  isLoading: boolean
}

const BrowseQuestionsForm = ({
  initialize,
  handleSubmit,
  onSyncValidationSuccess,
  isLoading,
}: TFormProps & TProps) => {
  //
  const globalClasses = useGlobalStyles()

  const onSubmit = handleSubmit((values, dispatch, { stopSubmit }) =>
    onSyncValidationSuccess(values)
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
          <Box mb={7}>
            <ButtonGroup variant="contained" color="secondary">
              <Button>{dict.buttons.top25}</Button>
              <Button>{dict.buttons.youCreated}</Button>
              <Button>{dict.buttons.youAnswered}</Button>
            </ButtonGroup>
          </Box>
          <form>
            <TextInput
              name="keywords"
              label={dict.form.keywords.label}
              maxLength={QUESTION_KEYWORDS_MAX_LENGTH}
              allowEmpty={true}
              allowSpecialChars={true}
              disabled={isLoading}
            />
            <SelectControl
              name="filter"
              label={dict.form.filter.label}
              options={dict.form.filter.options}
            />
            <SelectControl
              name="sortBy"
              label={dict.form.sortBy.label}
              options={dict.form.sortBy.options}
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

export default reduxForm<TBrowseQuestionsFormValues, any, any>({
  form: FormName.BrowseQuestionsForm,
  initialValues,
  touchOnBlur: false,
})(BrowseQuestionsForm)
