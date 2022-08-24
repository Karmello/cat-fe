import { IQuestion } from 'atw-shared/utils'

export type CurrentQuestionContext = {
  isContextMenuLoading: boolean
  setIsContextMenuLoading: (isContextMenuLoading: boolean) => void
  isSubmitting: boolean
  setIsSubmitting: (isSubmitting: boolean) => void
  isInReanswerMode: boolean
  setIsInReanswerMode: (isInReanswerMode: boolean) => void
  currentQuestions: {
    count: number
    data: IQuestion[]
  }
}
