import { useCallback } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import {
  Button,
  Divider,
  Label,
  Icon,
  Form,
  Dropdown,
  Input,
  Message,
} from 'client/semantic-imports'

import { QUESTION_SEARCH_MAX_LENGTH } from 'atw-shared/utils'
import { BrowseQuestionsFormValues } from 'client/utils'
import { useGetQuestionCategories } from 'client/api'
import { formatUsername } from 'client/helpers'
import { useAppContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  isLoading: boolean
  onSubmitClick: (data: BrowseQuestionsFormValues) => void
}

const SearchForm = ({ isLoading = false, onSubmitClick }: Props) => {
  const { t, i18n } = useTranslation()

  const { setBrowseQuestionsPageState, browseQuestionsPageState, authUser } =
    useAppContext()

  const { user } = browseQuestionsPageState

  const {
    control,
    register,
    watch,
    handleSubmit,
    formState: { isDirty, isSubmitting },
    setValue,
    setError,
  } = useFormContext()

  const { isFetching: isFetchingCategories, data: categories } = useGetQuestionCategories(
    {
      onError: err => {
        if (err?.msg) {
          setError('categories', {
            message: t(`apiMsgs.${err.msg.code}`),
          })
        }
      },
    }
  )

  const search = watch('search')

  const onSearchClearClick = () => {
    setValue('search', '', { shouldDirty: true })
  }

  const onClearClick = () => {
    setValue('categories', [], { shouldDirty: true })
    setValue('search', '', { shouldDirty: true })
  }

  const onUserFilterClear = () => {
    if (isLoading) return
    setBrowseQuestionsPageState(state => ({ ...state, user: null, pageNo: 1 }))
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
          search ? (
            <Icon
              className={globalStyles.icon}
              name="close"
              link
              onClick={onSearchClearClick}
            />
          ) : undefined
        }
        fluid
      />
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [register, t, search])

  return (
    <>
      <Message
        content={t('browseQuestionsPage.message')}
        className={globalStyles.message}
      />
      <Divider hidden section />
      {user && user._id.toString() !== authUser._id.toString() && (
        <>
          <div className={globalStyles.centered}>
            <Label size="large" className={globalStyles.chip}>
              {t('browseQuestionsPage.buttons.createdBy', {
                username: formatUsername(user.username),
              })}
              <Icon
                name="delete"
                onClick={onUserFilterClear}
                className={globalStyles.icon}
              />
            </Label>
          </div>
          <Divider hidden section />
        </>
      )}
      <Form
        onSubmit={handleSubmit(data => {
          return new Promise(resolve => {
            if (!isLoading) {
              onSubmitClick(data)
            } else {
              resolve(true)
            }
          })
        })}
      >
        <Form.Dropdown
          label={t('browseQuestionsPage.fields.categories.label')}
          control={() => (
            <Controller
              control={control}
              name="categories"
              render={({ field: { value, onChange } }) => {
                return (
                  <Dropdown
                    options={categories ? categories[i18n.language.toLowerCase()] : []}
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
                  />
                )
              }}
            />
          )}
        />
        <Divider hidden />
        <Form.Input
          label={t('browseQuestionsPage.fields.search.label')}
          input={searchInput}
        />
        <Divider hidden />
        <div className={globalStyles.centered}>
          <Button
            id="search-form-submit-btn"
            className={globalStyles.primaryBtn}
            content={t('common.buttons.search')}
            loading={isSubmitting}
          />
          <Button
            className={globalStyles.secondaryBtn}
            type="reset"
            onClick={onClearClick}
            disabled={!isDirty || isLoading}
          >
            {t('common.buttons.clear')}
          </Button>
        </div>
      </Form>
    </>
  )
}

export default SearchForm
