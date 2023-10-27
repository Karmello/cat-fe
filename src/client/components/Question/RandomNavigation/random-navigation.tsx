import { useAppContext } from 'client/hooks'
import { AppButton } from 'client/ui-building-blocks'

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
    <AppButton
      id="question-nav-next"
      variant="secondary"
      size="S2"
      iconName="forward"
      disabled={isLoadingQuestion || isSubmitting || isInReanswerMode}
      onClick={onNextClick}
    />
  )
}

export default RandomNavigation
