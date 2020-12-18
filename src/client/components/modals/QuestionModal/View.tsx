import React from 'react'
import { Formik } from 'formik'
import { Header, Modal } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { TAnswerQuestionFormValues, Direction } from 'utils/index'
import { DeleteQuestionModal } from 'client/components/index'

import ModalHeader from './ModalHeader'
import ModalContent from './ModalContent'
import initialValues from './initialValues'

type TProps = {
  no: number
  showQuickNavigation: boolean
  currentQuestionId: string
  inputData: IQuestion
  onSubmit: (values: TAnswerQuestionFormValues) => any
  onDelete: (id: string) => Promise<any>
  closeAppModal: () => void
  deletable: boolean
  isDeleting: boolean
  showDeleteModal: boolean
  setShowDeleteModal: (show: boolean) => void
  onNavigate: (direction: Direction) => void
}

const View = ({
  no,
  showQuickNavigation,
  currentQuestionId,
  inputData,
  onSubmit,
  onDelete,
  closeAppModal,
  deletable,
  isDeleting,
  showDeleteModal,
  setShowDeleteModal,
  onNavigate,
}: TProps) => {
  //
  const {
    _id,
    text,
    answers,
    options: { multipleChoice, maxSelectable },
  } = inputData

  const didVote = answers.some(answer => answer.votesInfo.didVote)

  /* istanbul ignore next */
  const onNavPrevClick = () => onNavigate(Direction.Prev)
  /* istanbul ignore next */
  const onNavNextClick = () => onNavigate(Direction.Next)
  /* istanbul ignore next */
  const onDropdownDeleteClick = () => setShowDeleteModal(true)
  /* istanbul ignore next */
  const onModalCancelClick = () => !isDeleting && setShowDeleteModal(false)
  /* istanbul ignore next */
  const onModalAcceptClick = () => onDelete(_id)
  /* istanbul ignore next */
  const onModalClose = () => !isDeleting && setShowDeleteModal(false)

  return (
    <>
      <Header as="h3">{text}</Header>
      <Formik initialValues={initialValues} onSubmit={onSubmit}>
        {({ values, handleSubmit, dirty, isValid, isSubmitting, setFieldValue }) => {
          //
          /* istanbul ignore next */
          const onQuestionSubmitClick = () => handleSubmit()

          return (
            <Modal
              open={Boolean(currentQuestionId)}
              onClose={closeAppModal}
              size={didVote ? 'large' : undefined}
            >
              <ModalHeader
                inputData={inputData}
                no={no}
                showQuickNavigation={showQuickNavigation}
                deletable={deletable}
                onNavPrevClick={onNavPrevClick}
                onNavNextClick={onNavNextClick}
                onDropdownDeleteClick={onDropdownDeleteClick}
                closeAppModal={closeAppModal}
              />
              <ModalContent
                text={text}
                didVote={didVote}
                isSubmitting={isSubmitting}
                answers={answers}
                multipleChoice={multipleChoice}
                values={values}
                setFieldValue={setFieldValue}
                maxSelectable={maxSelectable}
                dirty={dirty}
                isValid={isValid}
                onQuestionSubmitClick={onQuestionSubmitClick}
                inputData={inputData}
              />
            </Modal>
          )
        }}
      </Formik>
      <DeleteQuestionModal
        showDeleteModal={showDeleteModal}
        isDeleting={isDeleting}
        onModalClose={onModalClose}
        onModalAcceptClick={onModalAcceptClick}
        onModalCancelClick={onModalCancelClick}
      />
    </>
  )
}

export default View
