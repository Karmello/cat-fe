import React from 'react'
import { Formik } from 'formik'
import { Form, Button, Header, Modal, Icon, Segment } from 'semantic-ui-react'

import { ReportReason } from 'utils/index'
import dict from 'dictionary/index'
import initialValues from './initialValues'

export default ({
  showReportModal,
  makingRequest,
  onModalClose,
  onModalCancelClick,
  onReportConfirmClick,
}) => (
  <Modal size="tiny" open={showReportModal} onClose={onModalClose}>
    <Header icon={<Icon name="ban" color="red" />} content={dict.modals.reportQuestion.header} />
    <Modal.Content>
      <Segment basic padded>
        <Header as="h5">{dict.modals.reportQuestion.description}</Header>
        <Segment basic padded>
          <Formik initialValues={initialValues} onSubmit={onReportConfirmClick}>
            {({ handleSubmit, setFieldValue, values }) => (
              <Form loading={makingRequest} onSubmit={handleSubmit}>
                <Form.Checkbox
                  label={dict.modals.reportQuestion.reasons.duplicate}
                  value={ReportReason.Duplicate}
                  checked={values.reason === ReportReason.Duplicate}
                  onChange={(e, data) => setFieldValue('reason', data.value)}
                  radio
                />
                <Form.Checkbox
                  label={dict.modals.reportQuestion.reasons.badContent}
                  value={ReportReason.BadContent}
                  checked={values.reason === ReportReason.BadContent}
                  onChange={(e, data) => setFieldValue('reason', data.value)}
                  radio
                />
                <Form.Checkbox
                  label={dict.modals.reportQuestion.reasons.wrongLanguage}
                  value={ReportReason.WrongLanguage}
                  checked={values.reason === ReportReason.WrongLanguage}
                  onChange={(e, data) => setFieldValue('reason', data.value)}
                  radio
                />
              </Form>
            )}
          </Formik>
        </Segment>
      </Segment>
    </Modal.Content>
    <Modal.Actions>
      <Button.Group>
        <Button
          disabled={makingRequest}
          content={dict.modals.buttons.back}
          onClick={onModalCancelClick}
        />
        <Button
          disabled={makingRequest}
          content={dict.modals.buttons.submit}
          onClick={onReportConfirmClick}
          color="green"
        />
      </Button.Group>
    </Modal.Actions>
  </Modal>
)
