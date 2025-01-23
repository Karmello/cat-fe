import { useEffect, useLayoutEffect } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Filter, READ_QUESTIONS_MAX } from 'cat-shared/utils'
import { AppSegment } from 'client/ui-building-blocks'
import { QuestionsList } from 'client/components'
import { useGetQuestions } from 'client/api'
import { BrowseQuestionsFormValues } from 'client/utils'
import { useAppContext, useModalDialogContext } from 'client/hooks'
import { displaySnackBar, isAccountFull, getAccountStatus } from 'client/services'

import SearchForm from './SearchForm/search-form'

const BrowseQuestionsPage = () => {
  const { t } = useTranslation()

  const { setBrowseQuestionsPageState, browseQuestionsPageState, authUser } =
    useAppContext()

  const { filter, category, search, pageNo } = browseQuestionsPageState

  const accountStatus = getAccountStatus(authUser)

  const { showQuestionModal } = useModalDialogContext()

  const form = useForm<BrowseQuestionsFormValues>({
    mode: 'onChange',
    defaultValues: {
      filter: browseQuestionsPageState.filter,
      category: browseQuestionsPageState.category,
      search: browseQuestionsPageState.search,
    },
  })

  const singleStatusOption = !(isAccountFull(accountStatus) && filter !== Filter.All)

  useEffect(() => {
    if (singleStatusOption) {
      setBrowseQuestionsPageState(state => ({ ...state, filter: Filter.All }))
    }
    form.reset({ filter, category, search }, { keepDefaultValues: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const { data, refetch, isLoading, isFetching } = useGetQuestions({
    showQuestionModal,
    params: {
      filter,
      category,
      search,
      pageNo,
    },
    onSuccess: data => {
      form.reset({ filter, category, search }, { keepDefaultValues: true })
      if (!data?.data?.length) {
        setBrowseQuestionsPageState(state => ({ ...state, pageNo: 1 }))
      }
    },
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  useLayoutEffect(() => {
    refetch()
  }, [refetch])

  const onSubmitClick = (data: BrowseQuestionsFormValues) => {
    setBrowseQuestionsPageState(state => ({
      ...state,
      filter: data.filter,
      category: data.category,
      search: data.search,
    }))
    setTimeout(refetch)
  }

  const onPageChange = (pageNo: number) => {
    if (!isLoading && !isFetching) {
      setBrowseQuestionsPageState(state => ({ ...state, pageNo }))
      setTimeout(refetch)
    }
  }

  return (
    <FormProvider {...form}>
      <AppSegment
        headerProps={{
          text: t('browseQuestionsPage.header'),
          iconProps: { name: 'SEARCH' },
        }}
        marginBottom="medium"
      >
        <SearchForm
          activePage={pageNo}
          totalPages={Math.ceil(data?.count / READ_QUESTIONS_MAX) || 1}
          isLoading={isLoading || isFetching}
          onPageChange={onPageChange}
          onSubmitClick={onSubmitClick}
          singleStatusOption={singleStatusOption}
        />
      </AppSegment>
      <QuestionsList
        questionsData={data}
        title={t('browseQuestionsPage.list.total', { count: data?.count || 0 })}
        isLoading={isLoading}
        isFetching={isFetching}
        pageSize={READ_QUESTIONS_MAX}
        activePage={pageNo}
      />
    </FormProvider>
  )
}

export default BrowseQuestionsPage
