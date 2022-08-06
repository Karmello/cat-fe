import { Formik } from 'formik'
import { useTranslation } from 'react-i18next'
import { Button, Divider, Form, Checkbox, Message } from 'semantic-ui-react'

import { getDeactivationLink } from 'client/http'

import ConfirmModal from './confirm-modal'

let showModal

const DeactivateAccounForm = () => {
  const { t } = useTranslation('settingsPage')

  return (
    <>
      <ConfirmModal
        header={t('deactivation.confirmModal.header')}
        snackBarMsg={t('deactivation.confirmModal.snackBarMsg')}
        onProceedRequest={getDeactivationLink}
      >
        {_showModal => (showModal = _showModal)}
      </ConfirmModal>
      <Message content={t('deactivation.info')} />
      <Divider hidden />
      <Formik initialValues={{ confirmed: false }} onSubmit={null}>
        {({ handleSubmit, setFieldValue, values, dirty }) => {
          const onChange = (e, data) => setFieldValue('confirmed', data.checked)

          const onSubmit = () => {
            setFieldValue('confirmed', false)
            showModal()
          }

          return (
            <Form onSubmit={handleSubmit}>
              <Form.Field>
                <Checkbox
                  label={t('deactivation.label')}
                  checked={values.confirmed}
                  onChange={onChange}
                />
              </Form.Field>
              <Divider section />
              <Button
                content={t('buttons.deactivate')}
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
}

export default DeactivateAccounForm
