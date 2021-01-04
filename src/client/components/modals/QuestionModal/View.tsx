import React from 'react'
import { Formik } from 'formik'
import { Header, Modal } from 'semantic-ui-react'

import { Direction } from 'utils/index'
import { DeleteQuestionModal, ReportQuestionModal } from 'client/components/index'

import ModalHeader from './ModalHeader/index'
import ModalContent from './ModalContent/index'
import initialValues from './initialValues'

const View = props => {
  //
  const {
    inputData,
    onDelete,
    onReport,
    makingRequest,
    onSubmit,
    onNavigate,
    currentQuestionId,
    closeAppModal,
    showDeleteModal,
    setShowDeleteModal,
    showReportModal,
    setShowReportModal,
  } = props

  const {
    _id,
    text,
    answers,
    options: { multipleChoice, maxSelectable },
  } = inputData

  const didVote = answers.some(answer => answer.votesInfo.didVote)

  /* istanbul ignore next */
  const onDropdownDeleteClick = () => setShowDeleteModal(true)
  /* istanbul ignore next */
  const onDropdownReportClick = () => setShowReportModal(true)
  /* istanbul ignore next */
  const onModalCancelClick = () => {
    if (!makingRequest) {
      setShowDeleteModal(false)
      setShowReportModal(false)
    }
  }
  /* istanbul ignore next */
  const onDeleteConfirmClick = () => onDelete(_id)
  /* istanbul ignore next */
  const onReportConfirmClick = () => onReport(_id)
  /* istanbul ignore next */
  const onModalClose = () => {
    if (!makingRequest) {
      setShowDeleteModal(false)
      setShowReportModal(false)
    }
  }

  return (
    <>
      <Header as="h3">{text}</Header>
      <Formik initialValues={initialValues} onSubmit={onSubmit}>
        {({ values, handleSubmit, dirty, isValid, isSubmitting, setFieldValue, resetForm }) => {
          //
          /* istanbul ignore next */
          const onQuestionSubmitClick = () => handleSubmit()
          /* istanbul ignore next */
          const onNavPrevClick = () => {
            resetForm()
            onNavigate(Direction.Prev)
          }
          /* istanbul ignore next */
          const onNavNextClick = () => {
            resetForm()
            onNavigate(Direction.Next)
          }

          return (
            <Modal
              open={Boolean(currentQuestionId)}
              onClose={closeAppModal}
              size={didVote ? 'large' : undefined}
            >
              <ModalHeader
                onNavPrevClick={onNavPrevClick}
                onNavNextClick={onNavNextClick}
                onDropdownDeleteClick={onDropdownDeleteClick}
                onDropdownReportClick={onDropdownReportClick}
                {...props}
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
        makingRequest={makingRequest}
        onModalClose={onModalClose}
        onModalCancelClick={onModalCancelClick}
        onDeleteConfirmClick={onDeleteConfirmClick}
      />
      <ReportQuestionModal
        showReportModal={showReportModal}
        makingRequest={makingRequest}
        onModalClose={onModalClose}
        onModalCancelClick={onModalCancelClick}
        onReportConfirmClick={onReportConfirmClick}
      />
    </>
  )
}

export default View
