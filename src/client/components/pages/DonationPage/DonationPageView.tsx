import React from 'react'
import { Form, Divider, Button } from 'semantic-ui-react'
import { Formik } from 'formik'

import { MyDivider, MySection } from 'client/components/index'
import { handleError } from 'client/helpers/index'
import { checkPresence, checkMaxLength } from 'client/validation/index'
import { PageKey } from 'utils/index'
import dict from 'dictionary/index'

export default ({ actions }) => (
  <MySection name={PageKey.DonationPage}>
    <Formik
      initialValues={{ amount: 1, message: '' }}
      initialErrors={{ amount: '' }}
      onSubmit={() => null}
      validateOnChange={false}
      validateOnBlur={false}
      isInitialValid={true}
    >
      {({ values, errors, setFieldValue, setFieldError, isValid, resetForm }) => {
        //
        if (actions) isValid ? actions.enable() : actions.disable()

        const onClearBtnClick = () => resetForm()

        return (
          <div style={{ maxWidth: '350px', margin: '0 auto' }}>
            <div id="smart-button-container">
              <Form>
                <Form.Field
                  id="message"
                  name="messageInput"
                  label={dict.donationPage.form.fields.message.label}
                  control={Form.Input}
                  maxLength={127}
                  value={values.message}
                  onChange={(e, data) => {
                    setFieldValue('message', data.value)
                    setFieldError('message', checkMaxLength(100)(data.value) || undefined)
                  }}
                  error={handleError(errors, 'message')}
                />
                <MyDivider />
                <Form.Field
                  id="amount"
                  name="amountInput"
                  label={dict.donationPage.form.fields.amount.label}
                  type="number"
                  control={Form.Input}
                  min={1}
                  value={values.amount}
                  onChange={(e, data) => {
                    setFieldValue('amount', data.value)
                    setFieldError('amount', checkPresence(data.value) || undefined)
                  }}
                  error={handleError(errors, 'amount')}
                  style={{ width: '120px' }}
                />
                <MyDivider />
                <div style={{ textAlign: 'right' }}>
                  <Button basic onClick={onClearBtnClick}>
                    {dict.donationPage.form.buttons.clear}
                  </Button>
                </div>
              </Form>
              <Divider section />
              <div id="paypal-button-container" />
            </div>
          </div>
        )
      }}
    </Formik>
  </MySection>
)
