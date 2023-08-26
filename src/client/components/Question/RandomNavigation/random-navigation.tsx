import { Button } from 'semantic-ui-react'

import { useAppContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  isSubmitting: boolean
  isLoadingQuestion: boolean
  isFetchingQuestion: boolean
}

const RandomNavigation = ({
  isSubmitting,
  isLoadingQuestion,
  isFetchingQuestion,
}: Props) => {
  const { isInReanswerMode, randomQuestionIndex, setRandomQuestionIndex } =
    useAppContext()

  const onNextClick = () => {
    if (!isFetchingQuestion) {
      setRandomQuestionIndex(randomQuestionIndex + 1)
    }
  }

  return (
    <Button
      id="question-nav-next"
      icon="arrow right"
      onClick={onNextClick}
      className={globalStyles.secondaryBtn}
      disabled={isLoadingQuestion || isSubmitting || isInReanswerMode}
    />
  )
}

export default RandomNavigation
