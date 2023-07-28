import { useCallback } from 'react'
import { UseFormReturn, Controller } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Button, Divider, Label, Icon, Form, Dropdown, Input } from 'semantic-ui-react'
// import { DevTool } from '@hookform/devtools'

import { QUESTION_SEARCH_MAX_LENGTH } from 'atw-shared/utils'
import { PageKey, State, BrowseQuestionsFormValues } from 'client/utils'
import { setPageState } from 'client/store/actions'
import { useGetQuestionCategories } from 'client/api'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  form: UseFormReturn<BrowseQuestionsFormValues>
  isLoading: boolean
  onSubmitClick: (data: BrowseQuestionsFormValues) => void
}

const SearchForm = ({ isLoading = false, form, onSubmitClick }: Props) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  const apiUser = useSelector((state: State) => state.api.user)
  const user = useSelector((state: State) => state.page.BROWSE_QUESTIONS_PAGE.user)

  const { isFetching: isFetchingCategories, data: categories } = useGetQuestionCategories(
    {
      onError: err => {
        if (err?.msg) {
          form.setError('categories', {
            message: err.msg.text,
          })
        }
      },
    }
  )

  const {
    watch,
    register,
    handleSubmit,
    formState: { isDirty },
  } = form

  const search = watch('search')

  const onSearchClearClick = () => {
    form.setValue('search', '', { shouldDirty: true })
  }

  const onClearClick = () => {
    form.setValue('categories', [], { shouldDirty: true })
    form.setValue('search', '', { shouldDirty: true })
  }

  const onUserFilterClear = () => {
    dispatch(setPageState(PageKey.BrowseQuestionsPage, { user: null, pageNo: 1 }))
  }

  const searchInput = useCallback(() => {
    return (
      <Input
        input={() => (
          <input
            {...register('search')}
            placeholder={t('browseQuestionsPage.fields.search.placeholder')}
            maxLength={QUESTION_SEARCH_MAX_LENGTH}
            autoComplete="off"
          />
        )}
        icon={
          search ? <Icon name="close" link onClick={onSearchClearClick} /> : undefined
        }
        fluid
      />
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [register, t, search])

  return (
    <>
      {user && user.id !== apiUser._id && (
        <div style={{ textAlign: 'right' }}>
          <Label size="large">
            {user.username}
            <Icon name="delete" onClick={onUserFilterClear} />
          </Label>
          <Divider hidden />
        </div>
      )}
      <Form
        onSubmit={handleSubmit(data => {
          onSubmitClick(data)
        })}
      >
        <Form.Input
          label={t('browseQuestionsPage.fields.search.label')}
          input={searchInput}
          disabled={isLoading}
        />
        <Divider hidden />
        <Form.Dropdown
          label={t('browseQuestionsPage.fields.categories.label')}
          disabled={isLoading}
          control={() => (
            <Controller
              control={form.control}
              name="categories"
              render={({ field: { value, onChange } }) => {
                return (
                  <Dropdown
                    options={categories || []}
                    value={value}
                    onChange={(e, data) => {
                      onChange({ target: { value: data.value } })
                    }}
                    loading={isFetchingCategories}
                    placeholder={t('browseQuestionsPage.fields.categories.placeholder')}
                    noResultsMessage={t(
                      'browseQuestionsPage.fields.categories.noResultsMessage'
                    )}
                    search
                    selection
                    fluid
                    multiple
                    clearable
                  />
                )
              }}
            />
          )}
        />
        <Divider hidden />
        <Button
          className={globalStyles.primaryBtn}
          // color={isDirty ? 'blue' : 'green'}
          loading={isLoading}
          // labelPosition="right"
          // icon={isDirty ? 'hand point left outline' : 'search'}
          content={t('browseQuestionsPage.buttons.search')}
          // style={{ width: 125 }}
        />
        <Button
          className={globalStyles.secondaryBtn}
          type="reset"
          onClick={onClearClick}
          disabled={isLoading}
        >
          {t('browseQuestionsPage.buttons.clear')}
        </Button>
        {/* <DevTool control={control} placement="top-left" /> */}
      </Form>
    </>
  )
}

export default SearchForm
