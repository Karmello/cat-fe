import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { Question } from 'client/components'
import { displaySnackBar } from 'client/services'
import { AppParagraph, AppSegment, AppButton, AppLoader } from 'client/ui-building-blocks'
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

  const loading = isLoadingRandomIds || isFetchingRandomIds

  const noIds = randomIdsData?.data.length === 0

  return (
    <AppLoader active={loading} absolute={loading || noIds}>
      {noIds ? (
        <>
          <AppParagraph
            text={t('common.info.nothingToDisplay')}
            centered
            marginBottom="xsmall"
          />
          <AppButton
            text={t('common.buttons.refresh')}
            onClick={fetchRandomIds}
            centered
          />
        </>
      ) : (
        <AppSegment width="large" centered>
          <Question questionId={questionId} />
        </AppSegment>
      )}
    </AppLoader>
  )
}

export default RandomQuestionPage
