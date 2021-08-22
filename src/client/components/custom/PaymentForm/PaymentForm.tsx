import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import { hot } from 'react-hot-loader'
import { PayPalButton } from 'react-paypal-button-v2'
import { Form, Divider } from 'semantic-ui-react'
import { Formik } from 'formik'

import { Env } from 'shared/utils/index'
import { TPaymentData, TStore, REQUEST_DELAY, TEnv, CURRENCIES } from 'utils/index'
import { handleError } from 'client/helpers/index'
import { checkPresence, checkNumber } from 'client/validation/index'
import dict from 'dictionary/index'

import PaymentDetails from './PaymentDetails'

type TProps = {
  environment: TEnv
  defaultAmount: number
  minAmount?: number
  maxAmount?: number
  defaultPaymentData?: object
  showCloseButton?: boolean
  onSuccess?: (paymentData) => void
}

const PaymentForm = ({
  environment,
  defaultAmount,
  minAmount,
  maxAmount,
  defaultPaymentData,
  showCloseButton = true,
  onSuccess,
}: TProps) => {
  //
  const { APP_ENV, APP_LANG, PAYPAL_CLIENT_ID } = environment
  const currency = CURRENCIES[APP_LANG]
  const editable = minAmount !== undefined && maxAmount !== undefined

  useEffect(() => {
    if (editable) {
      const input = document.getElementById('paymentForm').getElementsByTagName('input')[0]
      const listener = (e: KeyboardEvent) => /[,.+-]/.test(e.key) && e.preventDefault()
      input.addEventListener('keypress', listener)
      return () => input.removeEventListener('keypress', listener)
    }
  }, [])

  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [paymentData, setPaymentData] = useState<TPaymentData>(
    (defaultPaymentData as TPaymentData) || null
  )

  const onButtonReady = () => setTimeout(() => setIsLoading(false), REQUEST_DELAY)
  const onError = () => setIsLoading(false)

  if (paymentData)
    return (
      <PaymentDetails
        paymentData={paymentData}
        setPaymentData={setPaymentData}
        showCloseButton={showCloseButton}
      />
    )

  return (
    <div id="paymentForm" style={{ maxWidth: '250px', margin: '0 auto' }}>
      <Formik
        initialValues={{ amount: defaultAmount }}
        initialErrors={{ amount: '' }}
        onSubmit={() => null}
        validateOnChange={false}
        validateOnBlur={false}
        isInitialValid={true}
      >
        {({ values, errors, isValid, setFieldValue, setFieldError, resetForm }) => {
          //
          const onClick = () => {
            if (!isValid || isLoading) return false
          }

          const onCancel = () => setIsLoading(false)

          const onApprove = (data, actions) => {
            setIsLoading(true)
            return actions.order.capture().then(details => {
              resetForm()
              setIsLoading(false)
              const paymentData = {
                orderID: data.orderID,
                update_time: details.update_time,
                status: details.status,
                amount: details.purchase_units[0].amount,
              }
              setPaymentData(paymentData)
              if (onSuccess) onSuccess(paymentData)
            })
          }

          return (
            <>
              <Form loading={isLoading}>
                {editable ? (
                  <Form.Field
                    label={dict.donationPage.form.fields.amount.label(currency)}
                    type="number"
                    control={Form.Input}
                    min={minAmount}
                    max={maxAmount}
                    placeholder={`${minAmount} - ${maxAmount}`}
                    value={values.amount}
                    onChange={(e, data) => {
                      setFieldValue('amount', data.value)
                      setFieldError(
                        'amount',
                        checkPresence(data.value) ||
                          checkNumber(minAmount, maxAmount)(data.value) ||
                          undefined
                      )
                    }}
                    error={handleError(errors, 'amount')}
                  />
                ) : (
                  <Form.Field
                    label={dict.donationPage.form.fields.amount.label(currency)}
                    control={Form.Input}
                    value={values.amount}
                  />
                )}
              </Form>
              <Divider section />
              <div style={{ pointerEvents: isLoading || !isValid ? 'none' : 'initial' }}>
                <PayPalButton
                  amount={values.amount}
                  onButtonReady={onButtonReady}
                  onClick={onClick}
                  onCancel={onCancel}
                  onApprove={onApprove}
                  onError={onError}
                  style={{ height: 42, color: 'silver' }}
                  options={{
                    clientId: APP_ENV !== Env.Local ? PAYPAL_CLIENT_ID : 'sb',
                    disableFunding: 'card',
                    currency: CURRENCIES[APP_LANG],
                  }}
                />
              </div>
            </>
          )
        }}
      </Formik>
    </div>
  )
}

export default hot(module)(
  connect((store: TStore) => ({
    environment: store.environment,
  }))(PaymentForm)
)
