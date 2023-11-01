import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { Question } from 'client/components'
import { displaySnackBar } from 'client/services'
import { AppLoader, AppParagraph, AppSegment, AppButton } from 'client/ui-building-blocks'
import { useGetRandomQuestionsIds } from 'client/api'
import { useAppContext } from 'client/hooks'

const RandomQuestionPage = () => {
  const { t } = useTranslation()

  const { randomQuestionIndex, setRandomQuestionIndex } = useAppContext()

  const {
    data: randomIdsData,
    refetch: fetchRandomIds,
    isLoading: isLoadingRandomIds,
    isFetching: isFetchingRandomIds,
  } = useGetRandomQuestionsIds({
    onSuccess: data => {
      if (data.data.length) {
        setRandomQuestionIndex(0)
      }
    },
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  useEffect(() => {
    setRandomQuestionIndex(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (
      randomQuestionIndex === null ||
      randomQuestionIndex > randomIdsData?.data.length - 1
    ) {
      fetchRandomIds()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [randomQuestionIndex])

  const questionId =
    randomQuestionIndex !== null ? randomIdsData?.data[randomQuestionIndex] : null

  const displayQuestion =
    !isLoadingRandomIds && !isFetchingRandomIds && randomIdsData?.data?.length > 0

  const nothingToDisplay =
    !isLoadingRandomIds && !isFetchingRandomIds && randomIdsData?.data?.length === 0

  return (
    <AppSegment width="large" centered>
      {displayQuestion && <Question questionId={questionId} />}
      <AppLoader active={isLoadingRandomIds || isFetchingRandomIds}>
        {nothingToDisplay && (
          <>
            <AppParagraph
              text={t('common.info.nothingToDisplay')}
              centered
              marginBottom
            />
            <AppButton
              text={t('common.buttons.refresh')}
              onClick={fetchRandomIds}
              centered
              size="small"
            />
          </>
        )}
      </AppLoader>
    </AppSegment>
  )
}

export default RandomQuestionPage
