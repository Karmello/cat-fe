import { Dispatch } from 'redux'

import { IQuestion } from 'shared/utils/index'
import { PageKey, Direction, TRemoteData, TModal, TBrowseQuestionsFormValues } from 'utils/index'

type TQuestionProps = {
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
}

export default TQuestionProps
