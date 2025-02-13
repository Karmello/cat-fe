import { useEffect } from 'react'

import { AppHeader, AppLoader, AppMessageBox } from 'client/ui-building-blocks'
import { useGetUser } from 'client/api'

type Props = {
  userId: string
  categoryId: string
}

export const RandomizerSummary = ({ userId, categoryId }: Props) => {
  const {
    refetch: fetchUser,
    isLoading,
    isFetching,
    data: getUserData,
  } = useGetUser({ userId })

  useEffect(() => {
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
      />
    </AppLoader>
  )
}
