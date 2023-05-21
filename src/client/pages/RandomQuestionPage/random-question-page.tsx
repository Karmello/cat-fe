import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Segment, Button } from 'semantic-ui-react'

import { useGetRandomQuestionsIds, useGetQuestion } from 'client/api'
import { Question } from 'client/components'
import { useSnackBar } from 'client/hooks'

const RandomQuestionPage = () => {
  const { t } = useTranslation()
  const { displaySnackBar } = useSnackBar()
  const [activeIndex, setActiveIndex] = useState<number>(null)
  const [isMakingRequest, setIsMakingRequest] = useState<boolean>(false)
  const [isInitialRequest, setIsInitialRequest] = useState<boolean>(true)

  const { data: randomIdsData, refetch: fetchRandomIds } = useGetRandomQuestionsIds({
    onSuccess: data => {
      if (data.data.length) {
        setActiveIndex(0)
      } else {
        setIsMakingRequest(false)
      }
    },
    onError: err => {
      setIsMakingRequest(false)
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const {
    data: questionData,
    refetch: fetchQuestion,
    isFetching: isFetchingQuestion,
  } = useGetQuestion({
    questionId: randomIdsData?.data[activeIndex],
  })

  useEffect(() => {
    if (activeIndex === null || activeIndex > randomIdsData.data.length - 1) {
      setIsMakingRequest(true)
      fetchRandomIds()
    } else if (activeIndex < randomIdsData?.data.length) {
      setIsMakingRequest(true)
      fetchQuestion().then(() => {
        setIsMakingRequest(false)
        setIsInitialRequest(false)
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex])

  const onNextClick = () => {
    setActiveIndex(activeIndex + 1)
  }

  return (
    <Segment
      raised
      loading={isMakingRequest && isInitialRequest}
      style={{ minHeight: '500px' }}
    >
      {!isMakingRequest && !randomIdsData?.data.length ? (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          {t('common.info.nothingToDisplay')}
        </div>
      ) : (
        <div>
          <Button
            id="question-nav-next"
            icon="arrow right"
            color="blue"
            floated="right"
            onClick={onNextClick}
            style={{ marginLeft: '7px' }}
          />
          <Question
            isMakingRequest={isMakingRequest || isFetchingQuestion}
            data={questionData?.data[0]}
          />
        </div>
      )}
    </Segment>
  )
}

export default RandomQuestionPage
