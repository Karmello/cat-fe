import React, { useState, useMemo, ReactNode } from 'react'
import { useDispatch } from 'react-redux'

import { AccountStatus } from 'shared/utils/index'
import { PageKey, AppSnackBarType, ModalName } from 'utils/index'
import { useStoreData, CurrentQuestionContext } from 'client/hooks'
import { copyToClipboard, getPageByKey } from 'client/helpers/index'
import { toggleSnackBar, toggleModal } from 'client/store/actions/index'
import { createFollowRequest, deleteFollowRequest, readQuestionRequest } from 'client/http/index'
import getMenuItems from 'client/components/QuestionContextMenu/menu-items'
import dict from 'dictionary/index'

const Context = React.createContext<CurrentQuestionContext>(null)

type Props = {
  children: ReactNode
}

export const Provider = ({ children }: Props) => {
  //
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isInReanswerMode, setIsInReanswerMode] = useState<boolean>(false)

  const {
    app: { currentAccountStatus, currentPageKey },
    modal: {
      [ModalName.QuestionModal]: { questionId },
    },
    remoteData: { user, question },
  } = useStoreData()

  const dispatch = useDispatch()

  let isDeletable = false
  let isFollowable = false
  let isReportable = false
  let isReanswerable = false

  if (user) {
    if (currentAccountStatus === AccountStatus.PAID) {
      isDeletable = user._id === question?.creatorId && currentPageKey !== PageKey.HomePage
      isFollowable = user._id !== question?.creatorId
      isReportable = user._id !== question?.creatorId
    }
    isReanswerable = Boolean(question?.voting)
  }

  const onReqEnd = () => {
    setIsLoading(false)
  }

  const onRefreshClick = () => {
    setIsLoading(true)
    readQuestionRequest(questionId).then(onReqEnd, onReqEnd)
  }

  const onShareClick = (id: string) => {
    const href = window.location.origin + getPageByKey(PageKey.QuestionPage).path + '?_id=' + id
    copyToClipboard(href)
    dispatch(
      toggleSnackBar(AppSnackBarType.Success, dict.questionPage.header.dropdown.linkCopiedMsg, {
        text: dict.questionPage.header.dropdown.open,
        href,
      })
    )
  }

  const onDeleteClick = () => {
    dispatch(toggleModal(ModalName.DeleteQuestionModal, true))
  }

  const onReportClick = () => {
    dispatch(toggleModal(ModalName.ReportQuestionModal, true))
  }

  const onFollowClick = () => {
    setIsLoading(true)
    if (!question.isFollowedByRequestor) {
      createFollowRequest(question).then(onReqEnd, onReqEnd)
    } else {
      deleteFollowRequest(question).then(onReqEnd, onReqEnd)
    }
  }

  const onReanswerClick = () => {
    setIsInReanswerMode(!isInReanswerMode)
  }

  const onCloseClick = () => {
    dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
    dispatch(toggleModal(ModalName.ReportQuestionModal, false))
  }

  const value = useMemo<CurrentQuestionContext>(() => {
    const value = {
      isLoading,
      currentPageKey,
      question,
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
      onCloseClick,
      menuItems: null,
    }

    const menuItems = getMenuItems(value)
    value.menuItems = menuItems

    return value
  }, [isLoading, question])

  return <Context.Provider value={value}>{children}</Context.Provider>
}

export const useContext = () => React.useContext<CurrentQuestionContext>(Context)
