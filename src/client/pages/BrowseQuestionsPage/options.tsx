import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Button, Form, Divider, Header, Label, Icon } from 'semantic-ui-react'
import { FormikProps } from 'formik'

import { Filter, QUESTION_KEYWORDS_MAX_LENGTH, SortBy } from 'atw-shared/utils'
import { storeFormState } from 'client/store/actions'
import { submitBrowseQuestionsForm } from 'client/helpers'
import { useStoreData } from 'client/hooks'
import { BrowseQuestionsFormValues, FormName } from 'client/utils'
import { checkMaxLength } from 'client/validation'

import { useContext } from './context'
import { FORM_CONFIG, SORT_OPTIONS } from './constants'

type Props = {
  formikProps: FormikProps<BrowseQuestionsFormValues>
}

const Options = ({ formikProps }: Props) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { form } = useStoreData()
  const { isLoading, setActivePage } = useContext()

  const browseQuestionsForm = form[FormName.BrowseQuestionsForm]

  const { values, setFieldValue, setFieldError, setValues } = formikProps
  const { sortOptions } = FORM_CONFIG.find(c => c.filter === values.filter)
  const disabled = sortOptions.length === 1 || isLoading

  const onUserFilterClear = () => {
    const formState = {
      ...browseQuestionsForm,
      userFilter: null,
      sortBy: SortBy.DateCreated,
    }
    setActivePage(1)
    setValues(formState)
    dispatch(storeFormState(FormName.BrowseQuestionsForm, formState))
    submitBrowseQuestionsForm()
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
      {sortOptions.length > 1 && (
        <>
          <Header
            as="label"
            content={t('browseQuestionsPage.fields.sort.label')}
            style={{ fontSize: '13px', fontWeight: 'bold' }}
          />
          <Form.Group inline style={{ marginTop: 10 }}>
            {sortOptions.map((value, i) => (
              <Form.Radio
                key={i}
                name="sortBy"
                label={SORT_OPTIONS[value].label}
                value={SORT_OPTIONS[value].value}
                checked={values.sortBy === SORT_OPTIONS[value].value}
                onChange={(e, { value }) => {
                  if (disabled) return
                  setFieldValue('sortBy', value)
                  setActivePage(1)
                  submitBrowseQuestionsForm()
                }}
              />
            ))}
          </Form.Group>
          <Divider section />
        </>
      )}
      <div style={{ display: 'flex', alignItems: 'flex-end' }}>
        <div style={{ flex: 1 }}>
          <Form.Input
            name="keywords"
            label={t('browseQuestionsPage.fields.keywords.label')}
            placeholder={t('browseQuestionsPage.fields.keywords.placeholder')}
            value={values.keywords}
            onChange={(e, { value }) => {
              const err = checkMaxLength(QUESTION_KEYWORDS_MAX_LENGTH)(value)
              setFieldError('keywords', err || undefined)
              setFieldValue('keywords', value)
            }}
            autoComplete="off"
            maxLength={QUESTION_KEYWORDS_MAX_LENGTH}
            style={{ marginTop: 10 }}
          />
        </div>
        <div style={{ marginLeft: '10px' }}>
          <Button
            type="button"
            basic
            onClick={() => {
              if (isLoading || !values.keywords) return
              setFieldValue('keywords', '')
              setActivePage(1)
              submitBrowseQuestionsForm()
            }}
            style={{ height: '38px' }}
          >
            {t('browseQuestionsPage.buttons.clear')}
          </Button>
        </div>
      </div>
      <Divider section />
      <Header
        as="label"
        content={t('browseQuestionsPage.fields.mustInclude.label')}
        style={{ fontSize: '13px', fontWeight: 'bold' }}
      />
      <Form.Group inline style={{ marginTop: 10 }}>
        {[
          t('browseQuestionsPage.fields.mustInclude.options.all'),
          t('browseQuestionsPage.fields.mustInclude.options.any'),
        ].map((label, i) => {
          const radioValues = [Filter.All, Filter.Any]
          return (
            <Form.Radio
              key={i}
              name="keywordsMode"
              label={label}
              value={radioValues[Number(i)]}
              checked={values.keywordsMode === radioValues[Number(i)]}
              onChange={(e, { value }) => {
                if (!values.keywords || isLoading) return
                setFieldValue('keywordsMode', value)
                setActivePage(1)
                submitBrowseQuestionsForm()
              }}
            />
          )
        })}
      </Form.Group>
      <Divider section />
      <Button
        id="hiddenSearchQuestionsButton"
        type="submit"
        style={{ display: 'none' }}
      />
      <Button
        type="submit"
        floated="right"
        color="blue"
        loading={isLoading}
        onClick={() => setActivePage(1)}
      >
        {t('browseQuestionsPage.buttons.search')}
      </Button>
    </>
  )
}

export default Options
