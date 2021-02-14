import React from 'react'
import { Formik } from 'formik'
import { Form, Button, Header, Modal, Icon, Segment } from 'semantic-ui-react'

import { ReportReason } from 'shared/utils/index'
import dict from 'dictionary/index'
import initialValues from './initialValues'
import TProps from './TProps'

export default (props: TProps) => (
  <Formik initialValues={initialValues} onSubmit={props.onConfirmClick}>
    {({ dirty, isValid, isSubmitting, handleSubmit, setFieldValue, values }) => (
      <Modal size="mini" open={props.show} onClose={props.onModalClose}>
        <Header
          icon={<Icon name="ban" color="red" />}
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
          </Segment>
        </Modal.Content>
        <Modal.Actions>
          <Button.Group>
            <Button
              disabled={props.makingRequest}
              content={dict.modals.buttons.back}
              onClick={props.onModalCancelClick}
            />
            <Button
              type="submit"
              disabled={
                /* istanbul ignore next */
                !dirty || !isValid || isSubmitting || props.makingRequest
              }
              content={dict.modals.buttons.report}
              color="red"
              onClick={props.onConfirmClick}
            />
          </Button.Group>
        </Modal.Actions>
      </Modal>
    )}
  </Formik>
)
