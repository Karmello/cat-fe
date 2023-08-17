import { createContext, useContext, useState, ReactNode } from 'react'

type TModalDialogContext = {
  showNoAccessModal: boolean
  toggleNoAccessModal: (open: boolean) => void
  showDeleteQuestionModal: boolean
  toggleDeleteQuestionModal: (open: boolean) => void
  showTerminateQuestionModal: boolean
  toggleTerminateQuestionModal: (open: boolean) => void
  showReportQuestionModal: boolean
  toggleReportQuestionModal: (open: boolean) => void
  showDeleteAccountModal: boolean
  toggleDeleteAccountModal: (open: boolean) => void
  showQuestionModal: boolean
  toggleQuestionModal: (open: boolean) => void
  closeAllModals: () => void
  activeQuestionId: string | null
  setActiveQuestionId: (id: string | null) => void
  activeQuestionNo: number | undefined
  setActiveQuestionNo: (id: number | undefined) => void
}

const ModalDialogContext = createContext<TModalDialogContext>({} as TModalDialogContext)

type Props = {
  children: ReactNode
}

export const ModalDialogContextProvider = ({ children }: Props) => {
  const [showNoAccessModal, toggleNoAccessModal] = useState<boolean>(false)
  const [showDeleteQuestionModal, toggleDeleteQuestionModal] = useState<boolean>(false)
  const [showTerminateQuestionModal, toggleTerminateQuestionModal] =
    useState<boolean>(false)
  const [showReportQuestionModal, toggleReportQuestionModal] = useState<boolean>(false)
  const [showDeleteAccountModal, toggleDeleteAccountModal] = useState<boolean>(false)

  const [showQuestionModal, toggleQuestionModal] = useState<boolean>(false)
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(null)
  const [activeQuestionNo, setActiveQuestionNo] = useState<number | undefined>(undefined)

  const closeAllModals = () => {
    toggleNoAccessModal(false)
    toggleDeleteQuestionModal(false)
    toggleTerminateQuestionModal(false)
    toggleReportQuestionModal(false)
    toggleDeleteAccountModal(false)
    toggleQuestionModal(false)
  }

  return (
    <ModalDialogContext.Provider
      value={{
        showNoAccessModal,
        toggleNoAccessModal,
        showDeleteAccountModal,
        toggleDeleteAccountModal,
        showTerminateQuestionModal,
        toggleTerminateQuestionModal,
        showReportQuestionModal,
        toggleReportQuestionModal,
        showDeleteQuestionModal,
        toggleDeleteQuestionModal,
        showQuestionModal,
        toggleQuestionModal,
        closeAllModals,
        activeQuestionId,
        setActiveQuestionId,
        activeQuestionNo,
        setActiveQuestionNo,
      }}
    >
      {children}
    </ModalDialogContext.Provider>
  )
}

export const useModalDialogContext = () => {
  return useContext(ModalDialogContext)
}
