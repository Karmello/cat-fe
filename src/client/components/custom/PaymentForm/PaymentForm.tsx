import React, { useEffect, useState, useMemo } from 'react'
import { connect, useDispatch } from 'react-redux'
import { hot } from 'react-hot-loader'
import { Form, Divider } from 'semantic-ui-react'
import { Formik } from 'formik'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, PaymentRequestButtonElement, useStripe } from '@stripe/react-stripe-js'

import { IPayment } from 'shared/utils/index'
import { TStore, REQUEST_DELAY, TEnv, CURRENCIES, AppSnackBarType } from 'utils/index'
import { handleError } from 'client/helpers/index'
import { checkPresence, checkNumber } from 'client/validation/index'
import { makePaymentRequest } from 'client/http/index'
import { toggleSnackBar } from 'client/store/actions/index'
import dict from 'dictionary/index'

import PaymentDetails from './PaymentDetails'

type TProps = {
  environment: TEnv
  defaultAmount: number
  minAmount?: number
  maxAmount?: number
  defaultPaymentData?: IPayment
  showCloseButton?: boolean
}

let stripePromise

const useOptions = (paymentRequest): any => {
  const options = useMemo(
    () => ({
      paymentRequest,
      style: {
        paymentRequestButton: {
          theme: 'dark',
          height: '48px',
          type: 'donate',
        },
      },
    }),
    [paymentRequest]
  )

  return options
}

const usePaymentRequest = ({ options, onPaymentMethod }) => {
  const stripe = useStripe()
  const [paymentRequest, setPaymentRequest] = useState(null)
  const [canMakePayment, setCanMakePayment] = useState(false)

  useEffect(() => {
    if (stripe && paymentRequest === null) {
      const pr = stripe.paymentRequest(options)
      setPaymentRequest(pr)
    }
  }, [stripe, options, paymentRequest])

  useEffect(() => {
    let subscribed = true
    if (paymentRequest) {
      paymentRequest.canMakePayment().then(res => {
        if (res && subscribed) {
          setCanMakePayment(true)
        }
      })
    }

    return () => {
      subscribed = false
    }
  }, [paymentRequest])

  useEffect(() => {
    if (paymentRequest) {
      paymentRequest.on('paymentmethod', onPaymentMethod)
    }
    return () => {
      if (paymentRequest) {
        paymentRequest.off('paymentmethod', onPaymentMethod)
      }
    }
  }, [paymentRequest, onPaymentMethod])

  return canMakePayment ? paymentRequest : null
}

const PaymentForm = ({
  environment,
  defaultAmount,
  minAmount,
  maxAmount,
  defaultPaymentData,
  showCloseButton = true,
}: TProps) => {
  //
  const { APP_LANG } = environment
  const currency = CURRENCIES[APP_LANG]
  const editable = minAmount !== undefined && maxAmount !== undefined

  const dispatch = useDispatch()

  // useEffect(() => {
  //   if (editable) {
  //     const input = document.getElementById('paymentForm').getElementsByTagName('input')[0]
  //     const listener = (e: KeyboardEvent) => /[,.+-]/.test(e.key) && e.preventDefault()
  //     input.addEventListener('keypress', listener)
  //     return () => input.removeEventListener('keypress', listener)
  //   }
  // }, [])

  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [paymentData, setPaymentData] = useState<IPayment>((defaultPaymentData as IPayment) || null)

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

  const paymentRequest = usePaymentRequest({
    options: {
      country: 'US',
      currency: 'usd',
      total: {
        label: 'Demo total',
        amount: 1000,
      },
    },
    onPaymentMethod: ({ complete, paymentMethod, ...data }) => {
      console.log('[PaymentMethod]', paymentMethod)
      console.log('[Customer Data]', data)
      complete('success')
    },
  })

  const options = useOptions(paymentRequest)

  if (!paymentRequest) {
    return null
  }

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

          const onApprove = data => {
            setIsLoading(true)
            makePaymentRequest(data)
              .then(res => {
                resetForm()
                setIsLoading(false)
                setPaymentData(res.data.config.payment)
              })
              .catch(() => {
                resetForm()
                setIsLoading(false)
                setPaymentData(null)
                dispatch(toggleSnackBar(AppSnackBarType.Error, dict.donationPage.errorMsg))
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
                <PaymentRequestButtonElement options={options} />
              </div>
            </>
          )
        }}
      </Formik>
    </div>
  )
}

const StripePaymentForm = (props: TProps) => {
  //
  if (!stripePromise) stripePromise = loadStripe(props.environment.STRIPE_PUBLISHABLE_KEY)

  return (
    <Elements stripe={stripePromise}>
      <PaymentForm {...props} />
    </Elements>
  )
}

export default hot(module)(
  connect((store: TStore) => ({
    environment: store.environment,
  }))(StripePaymentForm)
)
