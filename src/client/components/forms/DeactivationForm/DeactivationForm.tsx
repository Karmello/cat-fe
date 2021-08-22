import React from 'react'
import { Formik } from 'formik'
import { Button, Divider, Form, Checkbox, Message } from 'semantic-ui-react'

import { ConfirmModal } from 'client/components/index'
import { getDeactivationLink } from 'client/http/index'
import dict from 'dictionary/index'

let showModal

const DeactivationForm = () => (
  <>
    <ConfirmModal
      header={dict.settingsPage.deactivation.confirmModal.header}
      snackBarMsg={dict.settingsPage.deactivation.confirmModal.snackBarMsg}
      onProceedRequest={getDeactivationLink}
    >
      {_showModal => (showModal = _showModal)}
    </ConfirmModal>
    <Message content={dict.settingsPage.deactivation.info} style={{ textAlign: 'justify' }} />
    <Divider hidden />
    <Formik initialValues={{ confirmed: false }} onSubmit={null}>
      {({ handleSubmit, setFieldValue, values, dirty }) => {
        //
        const onChange = (e, data) => setFieldValue('confirmed', data.checked)

        const onSubmit = () => {
          setFieldValue('confirmed', false)
          showModal()
        }

        return (
          <Form onSubmit={handleSubmit}>
            <Form.Field>
              <Checkbox
                label={dict.settingsPage.deactivation.label}
                checked={values.confirmed}
                onChange={onChange}
              />
            </Form.Field>
            <Divider section />
            <Button
              content={dict.settingsPage.buttons.deactivate}
              color="red"
              floated="right"
              disabled={!dirty || !values.confirmed}
              onClick={onSubmit}
            />
          </Form>
        )
      }}
    </Formik>
  </>
)

export default DeactivationForm
