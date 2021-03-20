import React, { useState } from 'react'
import { connect } from 'react-redux'
import { hot } from 'react-hot-loader'
import { PayPalButton } from 'react-paypal-button-v2'
import { Form, Divider, Icon, Table, Header, Button } from 'semantic-ui-react'
import { Formik } from 'formik'

import { Env } from 'shared/utils/index'
import { PageKey, REQUEST_DELAY, TStore } from 'utils/index'
import { MySection } from 'client/components/index'
import { handleError, formatDateTime } from 'client/helpers/index'
import { checkPresence } from 'client/validation/index'
import dict from 'dictionary/index'

type TransactionData = {
  orderID: string
  update_time: string
  status: string
  given_name: string
  amount: {
    value: string
    currency_code: string
  }
}

const maxWidth = '325px'
const DEFAULT_AMOUNT = 1

const DonationPage = ({ environment }) => {
  //
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [transactionData, setTransactionData] = useState<TransactionData>(null)

  const onButtonReady = () => setTimeout(() => setIsLoading(false), REQUEST_DELAY)

  const onError = err => {
    setIsLoading(false)
    console.log(err)
  }

  const onCloseBtnClick = () => setTransactionData(null)

  const { APP_ENV, PAYPAL_CLIENT_ID } = environment

  return (
    <MySection name={PageKey.DonationPage}>
      {!transactionData && (
        <Formik
          initialValues={{ amount: DEFAULT_AMOUNT }}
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
                setTransactionData({
                  orderID: data.orderID,
                  update_time: details.update_time,
                  status: details.status,
                  given_name: details.payer.name.given_name,
                  amount: details.purchase_units[0].amount,
                })
              })
            }

            return (
              <div style={{ maxWidth, margin: '0 auto' }}>
                <Form loading={isLoading}>
                  <Form.Field
                    label={dict.donationPage.form.fields.amount.label}
                    type="number"
                    control={Form.Input}
                    min={1}
                    max={100000}
                    value={values.amount}
                    onChange={(e, data) => {
                      setFieldValue('amount', data.value)
                      setFieldError('amount', checkPresence(data.value) || undefined)
                    }}
                    error={handleError(errors, 'amount')}
                    style={{ width: '120px' }}
                  />
                </Form>
                <Divider section />
                <div style={{ pointerEvents: isLoading || !isValid ? 'none' : 'initial' }}>
                  <PayPalButton
                    amount={values.amount || DEFAULT_AMOUNT}
                    onButtonReady={onButtonReady}
                    onClick={onClick}
                    onCancel={onCancel}
                    onApprove={onApprove}
                    onError={onError}
                    style={{ height: 42 }}
                    options={APP_ENV !== Env.Local ? { clientId: PAYPAL_CLIENT_ID } : undefined}
                  />
                </div>
              </div>
            )
          }}
        </Formik>
      )}
      {transactionData && (
        <div style={{ maxWidth, margin: '0 auto', textAlign: 'center' }}>
          <Icon
            name={status === 'COMPLETED' ? 'check circle outline' : 'exclamation circle'}
            color="green"
            size="huge"
          />
          <Header as="h3" content={`Thank you ${transactionData.given_name} !`} />
          <Divider hidden />
          <Table basic="very" celled>
            <Table.Body>
              <Table.Row>
                <Table.Cell>order ID</Table.Cell>
                <Table.Cell>
                  <b>{transactionData.orderID}</b>
                </Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>date & time</Table.Cell>
                <Table.Cell>
                  <b>{formatDateTime(transactionData.update_time)}</b>
                </Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>amount</Table.Cell>
                <Table.Cell>
                  <b>{`${transactionData.amount.value} ${transactionData.amount.currency_code}`}</b>
                </Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>status</Table.Cell>
                <Table.Cell>
                  <b>{status}</b>
                </Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table>
          <Divider hidden />
          <Button content={dict.donationPage.buttons.close} onClick={onCloseBtnClick} />
        </div>
      )}
    </MySection>
  )
}

export default hot(module)(
  connect((store: TStore) => ({
    environment: store.environment,
  }))(DonationPage)
)
