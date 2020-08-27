import React from 'react'
import { ButtonGroup, Button, Box } from '@material-ui/core'

// import { QUESTION_KEYWORDS_MAX_LENGTH } from 'shared/utils/index'
// import { FormName, TBrowseQuestionsFormValues, TFormProps } from 'utils/index'
// import { FormLayout, TextAvatar } from 'client/components/index'
// import initialValues from './initialValues'
import dict from './dictionary'

const BrowseQuestionsForm = () => {
  //
  return (
    <>
      <div>
        <Box mb={7}>
          <ButtonGroup variant="contained" color="secondary">
            <Button>{dict.buttons.top25}</Button>
            <Button>{dict.buttons.youCreated}</Button>
            <Button>{dict.buttons.youAnswered}</Button>
          </ButtonGroup>
        </Box>
        <form>
          {/* <TextInput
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
            /> */}
        </form>
      </div>
      <div>
        <div>
          <ButtonGroup variant="contained" color="secondary">
            <Button>{dict.buttons.reset}</Button>
            <Button>{dict.buttons.submit}</Button>
          </ButtonGroup>
        </div>
      </div>
    </>
  )
}

export default BrowseQuestionsForm
