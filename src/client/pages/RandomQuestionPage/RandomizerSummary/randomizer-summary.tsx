import { useEffect, useCallback } from 'react'

import { AppButton, AppHeader, AppLoader, AppMessageBox } from 'client/ui-building-blocks'
import { Filter } from 'cat-shared/utils'
import { usePageStateContext, usePage } from 'client/hooks'
import { useGetUser } from 'client/api'

type Props = {
  userId: string
  categoryId: string
}

export const RandomizerSummary = ({ userId, categoryId }: Props) => {
  const { setBrowseQuestionsPageState } = usePageStateContext()
  const { navigateTo } = usePage()

  const {
    refetch: fetchUser,
    isLoading,
    isFetching,
    data: getUserData,
  } = useGetUser({ userId })

  useEffect(() => {
    window.scrollTo(0, 0)
    fetchUser()
  }, [])

  const isLoaderActive = isLoading || isFetching

  const categoryStat = getUserData?.data.count.answersStats.find(
    stat => stat.category === categoryId
  ) || {
    count: 0,
    correctCount: 0,
  }

  const { count, correctCount } = categoryStat

  const percentage = ((correctCount / count) * 100).toLocaleString('en', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  })

  const text = `You answered ${correctCount} out of ${count} questions correctly. This is ${percentage}% of correctness.`

  const goToCategoryHistory = useCallback(() => {
    setBrowseQuestionsPageState(state => ({
      ...state,
      filter: Filter.Answered,
      search: '',
      category: categoryId,
    }))
    navigateTo({ path: '/browse' })
  }, [])

  return (
    <AppLoader active={isLoaderActive}>
      <AppMessageBox
        headerNode={
          <AppHeader
            text={text}
            iconProps={{
              name: 'CHECK',
              size: 'xlarge',
              variant: 'success',
            }}
          />
        }
        buttonNode={
          <AppButton
            text="See your answers for this category"
            onClick={goToCategoryHistory}
            variant="outlined"
            position="center"
          />
        }
      />
    </AppLoader>
  )
}
