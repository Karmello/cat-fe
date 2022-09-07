import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Button, Form, Divider, Label, Icon } from 'semantic-ui-react'
import { FormikProps } from 'formik'

import { QUESTION_SEARCH_MAX_LENGTH } from 'atw-shared/utils'
import { setFormState } from 'client/store/actions'
import { useStoreData, useBrowseQuestionsContext } from 'client/hooks'
import { BrowseQuestionsFormValues, FormName } from 'client/utils'
import { checkMaxLength } from 'client/validation'

type Props = {
  formikProps: FormikProps<BrowseQuestionsFormValues>
  isLoading: boolean
}

const Options = ({ formikProps, isLoading = false }: Props) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { form } = useStoreData()
  const { setActivePage } = useBrowseQuestionsContext()

  const browseQuestionsForm = form[FormName.BrowseQuestionsForm]

  const { values, setFieldValue, setFieldError, setValues, dirty } = formikProps

  const onUserFilterClear = () => {
    const formState = {
      ...browseQuestionsForm,
      userFilter: null,
    }
    setActivePage(1)
    setValues(formState)
    dispatch(setFormState(FormName.BrowseQuestionsForm, formState))
  }

  return (
    <>
      {values.userFilter && (
        <div style={{ textAlign: 'right' }}>
          <Label size="large">
            {values.userFilter.username}
            <Icon name="delete" onClick={onUserFilterClear} />
          </Label>
          <Divider hidden />
        </div>
      )}
      <Form.Input
        name="search"
        label={t('browseQuestionsPage.fields.search.label')}
        placeholder={t('browseQuestionsPage.fields.search.placeholder')}
        value={values.search}
        onChange={(e, { value }) => {
          const err = checkMaxLength(QUESTION_SEARCH_MAX_LENGTH)(value)
          setFieldError('search', err || undefined)
          setFieldValue('search', value)
        }}
        autoComplete="off"
        maxLength={QUESTION_SEARCH_MAX_LENGTH}
        style={{ marginTop: 10 }}
      />
      <Divider hidden />
      <div style={{ textAlign: 'right' }}>
        <Button.Group>
          <Button
            onClick={e => {
              setFieldValue('search', '')
              e.preventDefault()
            }}
            style={{ height: '38px' }}
          >
            {t('browseQuestionsPage.buttons.clear')}
          </Button>
          <Button
            color="blue"
            loading={isLoading}
            labelPosition="right"
            icon={!dirty ? 'checkmark' : 'hand point left outline'}
            content={t('browseQuestionsPage.buttons.search')}
          />
        </Button.Group>
      </div>
    </>
  )
}

export default Options
