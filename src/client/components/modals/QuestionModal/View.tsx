import React from 'react'
import { Formik } from 'formik'
import { Modal } from 'semantic-ui-react'

import { Direction } from 'utils/index'
import { DeleteQuestionModal, ReportQuestionModal } from 'client/components/index'

import Header from './Header/index'
import Content from './Content/index'
import QuestionStats from './QuestionStats'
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
      <Modal
        open={Boolean(currentQuestionId)}
        onClose={closeAppModal}
        size={didVote ? 'large' : undefined}
      >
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
              <>
                <Modal.Header>
                  <Header
                    onNavPrevClick={onNavPrevClick}
                    onNavNextClick={onNavNextClick}
                    onDropdownDeleteClick={onDropdownDeleteClick}
                    onDropdownReportClick={onDropdownReportClick}
                    {...props}
                  />
                </Modal.Header>
                <Modal.Content scrolling>
                  {!didVote ? (
                    <Content
                      text={text}
                      isSubmitting={isSubmitting}
                      answers={answers}
                      multipleChoice={multipleChoice}
                      values={values}
                      setFieldValue={setFieldValue}
                      maxSelectable={maxSelectable}
                      dirty={dirty}
                      isValid={isValid}
                      onQuestionSubmitClick={onQuestionSubmitClick}
                    />
                  ) : (
                    <QuestionStats inputData={inputData} />
                  )}
                </Modal.Content>
              </>
            )
          }}
        </Formik>
      </Modal>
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
