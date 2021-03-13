import { Dispatch } from 'redux'

import { IQuestion } from 'shared/utils/index'

import {
  PageKey,
  Direction,
  TRemoteData,
  TModal,
  TBrowseQuestionsFormValues,
  TAnswerQuestionFormValues,
} from 'utils/index'

type TAnswerQuestionFormProps = {
  dispatch?: Dispatch
  no?: number
  inputData: IQuestion
  closeModal?: () => void
  onNavigate?: (direction: Direction) => void
  remoteData?: TRemoteData
  modal?: TModal
  currentPageKey?: PageKey
  browseQuestionsForm?: TBrowseQuestionsFormValues
  makingRequest?: boolean
  setMakingRequest?: (isMaking: boolean) => void
  showStats?: boolean
  didVote?: boolean
  onToggleStatsClick?: () => void
  onQuestionSubmitClick?: () => void
  disabled?: boolean
  disableForm?: boolean
  onNavPrevClick?: () => void
  onNavNextClick?: () => void
  showQuickNavigation?: boolean
  isSubmitting?: boolean
  setFieldValue?: (fieldName: string, value: any) => void
  values?: TAnswerQuestionFormValues
}

export default TAnswerQuestionFormProps
