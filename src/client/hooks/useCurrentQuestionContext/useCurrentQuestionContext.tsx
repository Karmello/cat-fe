import React, { useState, useMemo, ReactNode } from 'react'
import { useDispatch } from 'react-redux'
import isEmpty from 'lodash/isEmpty'

import { AccountStatus } from 'atw-shared/utils'
import i18n from 'client/dictionary/i18n'
import { PageKey, AppSnackBarType, ModalName } from 'client/utils'
import { toggleSnackBar, toggleModal } from 'client/store/actions'
import getMenuItems from 'client/components/Question/ContextMenu/menu-items'

import {
  useStoreData,
  usePage,
  CurrentQuestionContext,
  useGetTopQuestions,
  useGetQuestions,
  useGetQuestion,
} from 'client/hooks'

import {
  createFollowRequest,
  deleteFollowRequest,
  readQuestionRequest,
} from 'client/http'

import { copyToClipboard } from './helpers'

const Context = React.createContext<CurrentQuestionContext>(null)

type Props = {
  children: ReactNode
}

export const Provider = ({ children }: Props) => {
  const {
    app: { currentAccountStatus, currentPageKey },
    modal: {
      [ModalName.QuestionModal]: { questionId },
    },
    api: { user },
  } = useStoreData()

  const { t } = i18n
  const { getPageByKey } = usePage()
  const { data: topQuestions } = useGetTopQuestions()
  const { data: questions } = useGetQuestions()
  const { data: question } = useGetQuestion()

  const [isContextMenuLoading, setIsContextMenuLoading] = useState<boolean>(false)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [isInReanswerMode, setIsInReanswerMode] = useState<boolean>(false)

  const currentQuestions = useMemo(() => {
    return (
      (currentPageKey === PageKey.HomePage && topQuestions) ||
      (currentPageKey === PageKey.BrowseQuestionsPage && questions)
    )
  }, [topQuestions, questions, currentPageKey])

  const currentQuestion = useMemo(() => {
    return question?.data[0] || currentQuestions?.data?.find(q => q._id === questionId)
  }, [question, questionId, currentQuestions])

  const dispatch = useDispatch()

  let isDeletable = false
  let isFollowable = false
  let isReportable = false
  let isReanswerable = false

  if (user) {
    if (currentAccountStatus === AccountStatus.PAID) {
      isDeletable =
        user._id === currentQuestion?.creatorId && currentPageKey !== PageKey.HomePage
      isFollowable = user._id !== currentQuestion?.creatorId
      isReportable = user._id !== currentQuestion?.creatorId
    }
    isReanswerable = currentQuestion?.voting && !isEmpty(currentQuestion?.voting)
  }

  const onRefreshClick = () => {
    const onReqEnd = () => {
      setIsContextMenuLoading(false)
    }
    setIsContextMenuLoading(true)
    readQuestionRequest(String(currentQuestion?._id)).then(onReqEnd, onReqEnd)
  }

  const onShareClick = (id: string) => {
    const href =
      window.location.origin + getPageByKey(PageKey.QuestionPage).path + '?_id=' + id
    copyToClipboard(href)
    dispatch(
      toggleSnackBar(AppSnackBarType.Success, t('question.contextMenu.msgs.linkCopied'), {
        text: t('question.contextMenu.msgs.open'),
        href,
      })
    )
  }

  const onDeleteClick = () => {
    if (isDeletable) {
      dispatch(toggleModal(ModalName.DeleteQuestionModal, true))
    }
  }

  const onReportClick = () => {
    if (isReportable) {
      dispatch(toggleModal(ModalName.ReportQuestionModal, true))
    }
  }

  const onFollowClick = () => {
    const onReqEnd = () => {
      setIsContextMenuLoading(false)
    }
    if (isFollowable) {
      setIsContextMenuLoading(true)
      if (!currentQuestion?.isFollowedByRequestor) {
        createFollowRequest(currentQuestion).then(onReqEnd, onReqEnd)
      } else {
        deleteFollowRequest(currentQuestion).then(onReqEnd, onReqEnd)
      }
    }
  }

  const onReanswerClick = () => {
    if (isReanswerable) {
      setIsInReanswerMode(!isInReanswerMode)
    }
  }

  const onModalClose = () => {
    dispatch(toggleModal(ModalName.QuestionModal, false))
  }

  const value = useMemo<CurrentQuestionContext>(() => {
    const value = {
      isLoading:
        currentAccountStatus !== AccountStatus.UNKNOWN && !currentQuestion?.voting,
      isContextMenuLoading,
      setIsContextMenuLoading,
      isSubmitting,
      setIsSubmitting,
      currentPageKey,
      currentQuestions,
      currentQuestion,
      isInReanswerMode,
      setIsInReanswerMode,
      isDeletable,
      isFollowable,
      isReportable,
      isReanswerable,
      onRefreshClick,
      onShareClick,
      onDeleteClick,
      onReportClick,
      onFollowClick,
      onReanswerClick,
      onModalClose,
      menuItems: null,
    }

    const menuItems = getMenuItems(value)
    value.menuItems = menuItems

    return value
  }, [currentQuestion, isContextMenuLoading, isInReanswerMode, isSubmitting])

  return <Context.Provider value={value}>{children}</Context.Provider>
}

export const useContext = () => React.useContext<CurrentQuestionContext>(Context)
