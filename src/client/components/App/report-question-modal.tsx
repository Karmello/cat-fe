import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Formik } from 'formik'
import { Form, Button, Header, Modal, Icon, Segment } from 'semantic-ui-react'

import { ReportReason } from 'atw-shared/utils'
import { ModalName, AppSnackBarType } from 'client/utils'
import { useStoreData } from 'client/hooks'
import { createQuestionReportRequest } from 'client/http'
import { toggleModal, toggleSnackBar } from 'client/store/actions'
import dict from 'client/dictionary'

const initialValues = {
  reason: '',
}

const ReportQuestionModal = () => {
  //
  const dispatch = useDispatch()
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const {
    modal: {
      [ModalName.ReportQuestionModal]: { open },
    },
    api: { question },
  } = useStoreData()

  if (!open) return null

  const onSubmit = ({ reason }: { reason: ReportReason }) => {
    setIsLoading(true)
    createQuestionReportRequest(question, reason).then(
      () => {
        setIsLoading(false)
        dispatch(toggleModal(ModalName.ReportQuestionModal, false))
        dispatch(
          toggleSnackBar(
            AppSnackBarType.Success,
            dict.questionPage.header.dropdown.questionReportedMsg
          )
        )
      },
      () => {
        setIsLoading(false)
        dispatch(toggleModal(ModalName.ReportQuestionModal, false))
        dispatch(
          toggleSnackBar(
            AppSnackBarType.Error,
            dict.questionPage.header.dropdown.questionAlreadyReportedMsg
          )
        )
      }
    )
  }

  const onCloseClick = () => {
    dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
    dispatch(toggleModal(ModalName.ReportQuestionModal, false))
  }

  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      {({ dirty, isValid, isSubmitting, handleSubmit, setFieldValue, values }) => {
        //
        const onSubmitButtonClick = () => handleSubmit()

        return (
          <Modal
            size="mini"
            open={open}
            onClose={onCloseClick}
            centered={true}
            style={{
              position: 'absolute',
              top: '50%',
              transform: 'translateY(-50%)',
            }}
          >
            <Modal.Header
              content={
                <>
                  <Icon name="bug" color="red" style={{ marginRight: 10 }} />
                  {dict.modals.reportQuestion.header}
                </>
              }
            />
            <Modal.Content>
              <Segment basic>
                <Header as="h5">{dict.modals.reportQuestion.description}</Header>
                <Form loading={isLoading} onSubmit={handleSubmit}>
                  <Form.Checkbox
                    label={dict.modals.reportQuestion.reasons.duplicate}
                    value={ReportReason.Duplicate}
                    checked={values.reason === ReportReason.Duplicate}
                    onChange={(e, data) => setFieldValue('reason', data.value)}
                    radio
                    style={{ marginBottom: 10 }}
                  />
                  <Form.Checkbox
                    label={dict.modals.reportQuestion.reasons.badContent}
                    value={ReportReason.BadContent}
                    checked={values.reason === ReportReason.BadContent}
                    onChange={(e, data) => setFieldValue('reason', data.value)}
                    radio
                    style={{ marginBottom: 10 }}
                  />
                  <Form.Checkbox
                    label={dict.modals.reportQuestion.reasons.wrongLanguage}
                    value={ReportReason.WrongLanguage}
                    checked={values.reason === ReportReason.WrongLanguage}
                    onChange={(e, data) => setFieldValue('reason', data.value)}
                    radio
                  />
                </Form>
              </Segment>
            </Modal.Content>
            <Modal.Actions>
              <Button.Group>
                <Button
                  disabled={isLoading}
                  content={dict.modals.buttons.cancel}
                  onClick={onCloseClick}
                />
                <Button
                  type="submit"
                  disabled={!dirty || !isValid || isSubmitting || isLoading}
                  content={dict.modals.buttons.report}
                  color="red"
                  onClick={onSubmitButtonClick}
                />
              </Button.Group>
            </Modal.Actions>
          </Modal>
        )
      }}
    </Formik>
  )
}

export default ReportQuestionModal
