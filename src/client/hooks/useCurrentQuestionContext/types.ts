import { SemanticICONS, SemanticCOLORS } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils'
import { PageKey } from 'utils/index'

export type CurrentQuestionContext = {
  isLoading: boolean
  currentPageKey: PageKey
  question: IQuestion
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
  onCloseClick: () => void
  menuItems: {
    label: string
    icon: {
      name: SemanticICONS
      color: SemanticCOLORS
      onClick: () => unknown
      hide?: boolean
    }
  }[]
}
