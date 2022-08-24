import { SemanticICONS, SemanticCOLORS } from 'semantic-ui-react'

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
  isDeletable: boolean
  isFollowable: boolean
  isReportable: boolean
  isReanswerable: boolean
  onRefreshClick: () => void
  onShareClick: (questionId: string) => void
  onDeleteClick: () => void
  onReportClick: () => void
  onFollowClick: () => void
  onReanswerClick: () => void
  onModalClose: () => void
  menuItems: {
    label: string
    icon: {
      name: SemanticICONS
      color: SemanticCOLORS
    }
    onClick: () => unknown
    hide?: boolean
  }[]
}
