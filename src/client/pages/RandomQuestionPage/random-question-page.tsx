import { useEffect, useState } from 'react'
import { Segment, Button } from 'semantic-ui-react'

import { useGetRandomQuestionsIds, useGetQuestion } from 'client/api'
import { Question } from 'client/components'

const RandomQuestionPage = () => {
  const [randomIds, setRandomIds] = useState<string[]>([])
  const [activeId, setActiveId] = useState<string>('')

  const { refetch: fetchRandomIds } = useGetRandomQuestionsIds({
    onSuccess: data => {
      setRandomIds(data.data)
      setActiveId(data.data[0])
    },
    onError: err => {
      //
    },
  })

  const {
    data: questionData,
    refetch: fetchQuestion,
    isLoading: isLoadingQuestion,
    isFetching: isFetchingQuestion,
  } = useGetQuestion({ questionId: activeId })

  useEffect(() => {
    if (!randomIds.length) {
      fetchRandomIds()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [randomIds])

  useEffect(() => {
    if (activeId) {
      fetchQuestion()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId])

  const onNextClick = () => {
    const sliced = randomIds.slice(1, randomIds.length)
    setRandomIds(sliced)
    setActiveId(sliced[0])
  }

  return (
    <Segment loading={isLoadingQuestion} style={{ minHeight: '500px' }}>
      <Button
        icon="arrow right"
        size="huge"
        color="blue"
        floated="right"
        onClick={onNextClick}
      />
      <Question
        isMakingRequest={isLoadingQuestion || isFetchingQuestion || !questionData}
        data={questionData?.data[0]}
      />
    </Segment>
  )
}

export default RandomQuestionPage
