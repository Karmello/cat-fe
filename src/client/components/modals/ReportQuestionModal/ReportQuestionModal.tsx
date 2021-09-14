import React from 'react'
import { connect } from 'react-redux'
import { Formik } from 'formik'
import { Form, Button, Header, Modal, Icon, Segment } from 'semantic-ui-react'

import { ReportReason } from 'shared/utils/index'
import { ModalName, TStore, TModal } from 'utils/index'
import { MyDivider } from 'client/components/index'
import dict from 'dictionary/index'
import initialValues from './initialValues'

type TProps = {
  modal: TModal
  makingRequest: boolean
  onModalClose: () => void
  onModalCancelClick: () => void
  onConfirmClick: (values: any) => void
}

const ReportQuestionModal = (props: TProps) => {
  //
  if (!props.modal.open) return null

  return (
    <Formik initialValues={initialValues} onSubmit={props.onConfirmClick}>
      {({ dirty, isValid, isSubmitting, handleSubmit, setFieldValue, values }) => {
        //
        const onSubmitButtonClick = () => handleSubmit()

        const onClose = () => {
          props.onModalCancelClick()
          props.onModalClose()
        }

        const onBackButtonClick = () => {
          props.onModalCancelClick()
        }

        return (
          <Modal size="mini" open={props.modal.open} onClose={onClose} centered>
            <Header
              icon={<Icon name="bug" color="red" />}
              content={dict.modals.reportQuestion.header}
            />
            <Modal.Content>
              <Header as="h5">{dict.modals.reportQuestion.description}</Header>
              <Segment basic>
                <Form loading={props.makingRequest} onSubmit={handleSubmit}>
                  <Form.Checkbox
                    label={dict.modals.reportQuestion.reasons.duplicate}
                    value={ReportReason.Duplicate}
                    checked={values.reason === ReportReason.Duplicate}
                    onChange={(e, data) => setFieldValue('reason', data.value)}
                    radio
                  />
                  <MyDivider height="5px" />
                  <Form.Checkbox
                    label={dict.modals.reportQuestion.reasons.badContent}
                    value={ReportReason.BadContent}
                    checked={values.reason === ReportReason.BadContent}
                    onChange={(e, data) => setFieldValue('reason', data.value)}
                    radio
                  />
                  <MyDivider height="5px" />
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
                  disabled={props.makingRequest}
                  content={dict.modals.buttons.cancel}
                  onClick={onBackButtonClick}
                />
                <Button
                  type="submit"
                  disabled={!dirty || !isValid || isSubmitting || props.makingRequest}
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

export default connect((store: TStore) => ({
  modal: store.modal[ModalName.ReportQuestionModal],
}))(ReportQuestionModal)
