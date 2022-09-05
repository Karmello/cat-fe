import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Button, Form, Divider, Header, Label, Icon } from 'semantic-ui-react'
import { FormikProps } from 'formik'

import { QUESTION_SEARCH_MAX_LENGTH } from 'atw-shared/utils'
import { setFormState } from 'client/store/actions'
import { useStoreData, useBrowseQuestionsContext } from 'client/hooks'
import { BrowseQuestionsFormValues, FormName } from 'client/utils'
import { checkMaxLength } from 'client/validation'

import { FORM_CONFIG, SORT_OPTIONS } from './constants'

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
  const { sortOptions } = FORM_CONFIG.find(c => c.filter === values.filter)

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
      <div style={{ display: 'flex', alignItems: 'flex-end' }}>
        <div style={{ flex: 1 }}>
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
        </div>
        <div style={{ marginLeft: '10px' }}>
          <Button
            basic
            onClick={e => {
              setFieldValue('search', '')
              e.preventDefault()
            }}
            style={{ height: '38px' }}
          >
            {t('browseQuestionsPage.buttons.clear')}
          </Button>
        </div>
      </div>
      <Divider hidden />
      {sortOptions.length > 1 && (
        <>
          <Divider section />
          <Header
            as="label"
            content={t('browseQuestionsPage.fields.sort.label')}
            style={{ fontSize: '13px', fontWeight: 'bold' }}
          />
          <Form.Group inline style={{ marginTop: 10 }}>
            {sortOptions.map((value, i) => (
              <Form.Radio
                key={i}
                name="sort"
                label={SORT_OPTIONS[value].label}
                value={SORT_OPTIONS[value].value}
                checked={values.sort === SORT_OPTIONS[value].value}
                onChange={(e, { value }) => {
                  setFieldValue('sort', value)
                }}
              />
            ))}
          </Form.Group>
        </>
      )}
      <Divider section />
      <Button
        floated="right"
        color="blue"
        loading={isLoading}
        labelPosition="right"
        icon={!dirty ? 'checkmark' : 'hand point left outline'}
        content={t('browseQuestionsPage.buttons.search')}
      />
    </>
  )
}

export default Options
