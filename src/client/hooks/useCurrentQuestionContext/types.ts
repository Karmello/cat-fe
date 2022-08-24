import { IQuestion } from 'atw-shared/utils'
import { PageKey } from 'client/utils'

export type CurrentQuestionContext = {
  isLoading: boolean
  isContextMenuLoading: boolean
  setIsContextMenuLoading: (isContextMenuLoading: boolean) => void
  isSubmitting: boolean
  setIsSubmitting: (isSubmitting: boolean) => void
  currentPageKey: PageKey
  currentQuestions: {
    count: number
    data: IQuestion[]
  }
  currentQuestion: IQuestion
  isInReanswerMode: boolean
  setIsInReanswerMode: (isInReanswerMode: boolean) => void
}
