import { useDispatch } from 'react-redux'
import { Formik } from 'formik'
import { useTranslation } from 'react-i18next'
import { Button, Divider, Form, Checkbox, Message } from 'semantic-ui-react'

import { ModalName } from 'client/utils'
import { toggleModal } from 'client/store/actions'

const DeactivateAccounForm = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  return (
    <div style={{ maxWidth: 500, margin: '0 auto' }}>
      <Message content={t('settingsPage.deactivation.info')} />
      <Divider hidden />
      <Formik initialValues={{ confirmed: false }} onSubmit={null}>
        {({ handleSubmit, setFieldValue, values, dirty }) => {
          const onChange = (e, data) => setFieldValue('confirmed', data.checked)

          const onSubmit = () => {
            setFieldValue('confirmed', false)
            dispatch(toggleModal(ModalName.DeleteAccountModal, true))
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
              <div style={{ textAlign: 'right' }}>
                <Button
                  content={t('common.buttons.deactivate')}
                  color="red"
                  disabled={!dirty || !values.confirmed}
                  onClick={onSubmit}
                />
              </div>
            </Form>
          )
        }}
      </Formik>
    </div>
  )
}

export default DeactivateAccounForm
