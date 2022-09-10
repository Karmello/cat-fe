import { useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Button, Divider, Label, Icon, Form } from 'semantic-ui-react'
import { useForm } from 'react-hook-form'

import { QUESTION_SEARCH_MAX_LENGTH } from 'atw-shared/utils'
import { setBrowseQuestionsUserFilter } from 'client/store/actions'
import { useStoreData, useBrowseQuestionsContext, useSnackBar } from 'client/hooks'
import { useGetQuestions } from 'client/api'

type Props = {
  isLoading: boolean
}

const SearchForm = ({ isLoading = false }: Props) => {
  const { t } = useTranslation()
  const { displaySnackBar } = useSnackBar()
  const dispatch = useDispatch()
  const { setActivePage } = useBrowseQuestionsContext()
  const { page } = useStoreData()

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
    reset,
    setError,
    getValues,
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      search: '',
    },
  })

  const questions = useGetQuestions({
    params: {
      filter: page.browseQuestionsFilter,
      userFilter: page.browseQuestionsUserFilter,
      search: getValues().search,
    },
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const onUserFilterClear = () => {
    setActivePage(1)
    dispatch(setBrowseQuestionsUserFilter(null))
  }

  const searchInput = useCallback(() => {
    return <input {...register('search')} maxLength={QUESTION_SEARCH_MAX_LENGTH} />
  }, [])

  return (
    <>
      {page.browseQuestionsUserFilter && (
        <div style={{ textAlign: 'right' }}>
          <Label size="large">
            {page.browseQuestionsUserFilter.username}
            <Icon name="delete" onClick={onUserFilterClear} />
          </Label>
          <Divider hidden />
        </div>
      )}
      <Form
        onSubmit={handleSubmit(() => {
          if (!questions.data?.data?.length) {
            setActivePage(1)
          }
          questions.refetch()
        })}
      >
        <Form.Input
          control={searchInput}
          label={t('browseQuestionsPage.fields.search.label')}
          placeholder={t('browseQuestionsPage.fields.search.placeholder')}
          autoComplete="off"
          style={{ marginTop: 10 }}
        />
        <Divider hidden />
        <div style={{ textAlign: 'right' }}>
          <Button.Group>
            <Button type="reset" style={{ height: '38px' }}>
              {t('browseQuestionsPage.buttons.clear')}
            </Button>
            <Button
              color="blue"
              loading={isLoading}
              labelPosition="right"
              icon={!isDirty ? 'checkmark' : 'hand point left outline'}
              content={t('browseQuestionsPage.buttons.search')}
            />
          </Button.Group>
        </div>
      </Form>
    </>
  )
}

export default SearchForm
