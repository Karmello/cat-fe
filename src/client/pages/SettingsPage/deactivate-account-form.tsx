import { Formik } from 'formik'
import { useTranslation } from 'react-i18next'
import { Button, Divider, Form, Checkbox, Message } from 'semantic-ui-react'

import { useGetDeactivationLink } from 'client/hooks'

import ConfirmModal from './confirm-modal'

let showModal

const DeactivateAccounForm = () => {
  const { t } = useTranslation()
  const { refetch: getDeactivationLink } = useGetDeactivationLink()

  return (
    <>
      <ConfirmModal
        header={t('settingsPage.deactivation.confirmModal.header')}
        snackBarMsg={t('settingsPage.deactivation.confirmModal.snackBarMsg')}
        onProceedRequest={getDeactivationLink}
      >
        {_showModal => (showModal = _showModal)}
      </ConfirmModal>
      <Message content={t('settingsPage.deactivation.info')} />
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
                  label={t('settingsPage.deactivation.label')}
                  checked={values.confirmed}
                  onChange={onChange}
                />
              </Form.Field>
              <Divider section />
              <Button
                content={t('common.buttons.deactivate')}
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
