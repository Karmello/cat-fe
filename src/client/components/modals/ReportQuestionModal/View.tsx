import React from 'react'
import { Formik } from 'formik'
import { Form, Button, Header, Modal, Icon, Segment, Divider } from 'semantic-ui-react'

import { ReportReason } from 'shared/utils/index'
import dict from 'dictionary/index'
import initialValues from './initialValues'
import TProps from './TProps'

export default (props: TProps) => (
  <Modal size="tiny" open={props.show} onClose={props.onModalClose}>
    <Header icon={<Icon name="ban" color="red" />} content={dict.modals.reportQuestion.header} />
    <Modal.Content>
      <Segment basic padded>
        <Header as="h5">{dict.modals.reportQuestion.description}</Header>
        <Segment basic padded>
          <Formik initialValues={initialValues} onSubmit={props.onConfirmClick}>
            {({ dirty, isValid, isSubmitting, handleSubmit, setFieldValue, values }) => (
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
                <Divider hidden />
                <Button.Group floated="right">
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
                    content={dict.modals.buttons.submit}
                    color="green"
                  />
                </Button.Group>
              </Form>
            )}
          </Formik>
        </Segment>
      </Segment>
    </Modal.Content>
  </Modal>
)
