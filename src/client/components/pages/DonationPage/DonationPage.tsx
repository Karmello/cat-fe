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
import { checkPresence, checkNumber } from 'client/validation/index'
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

const MIN_AMOUNT = 1
const MAX_AMOUNT = 10000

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
      <div style={{ maxWidth: '325px', margin: '0 auto' }}>
        {!transactionData && (
          <Formik
            initialValues={{ amount: MIN_AMOUNT }}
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
                <>
                  <Form loading={isLoading}>
                    <Form.Field
                      label={dict.donationPage.form.fields.amount.label}
                      type="number"
                      control={Form.Input}
                      min={MIN_AMOUNT}
                      max={MAX_AMOUNT}
                      placeholder={`${MIN_AMOUNT} - ${MAX_AMOUNT}`}
                      value={values.amount}
                      onChange={(e, data) => {
                        setFieldValue('amount', data.value)
                        setFieldError(
                          'amount',
                          checkPresence(data.value) ||
                            checkNumber(MIN_AMOUNT, MAX_AMOUNT)(data.value) ||
                            undefined
                        )
                      }}
                      error={handleError(errors, 'amount')}
                      style={{ width: '130px' }}
                    />
                  </Form>
                  <Divider section />
                  <div style={{ pointerEvents: isLoading || !isValid ? 'none' : 'initial' }}>
                    <PayPalButton
                      amount={values.amount || MIN_AMOUNT}
                      onButtonReady={onButtonReady}
                      onClick={onClick}
                      onCancel={onCancel}
                      onApprove={onApprove}
                      onError={onError}
                      style={{ height: 42 }}
                      options={{ clientId: APP_ENV !== Env.Local ? PAYPAL_CLIENT_ID : 'sb' }}
                    />
                  </div>
                </>
              )
            }}
          </Formik>
        )}
        {transactionData && (
          <div style={{ textAlign: 'center' }}>
            <Icon name="check circle outline" color="green" size="huge" />
            <Header
              as="h3"
              content={dict.donationPage.paragraphs.thankYou(transactionData.given_name)}
            />
            <Divider hidden />
            <Table basic="very" celled>
              <Table.Body>
                <Table.Row>
                  <Table.Cell>
                    <b>{dict.donationPage.summaryTable.orderID}</b>
                  </Table.Cell>
                  <Table.Cell>{transactionData.orderID}</Table.Cell>
                </Table.Row>
                <Table.Row>
                  <Table.Cell>
                    <b style={{ whiteSpace: 'nowrap' }}>
                      {dict.donationPage.summaryTable.dateAndTime}
                    </b>
                  </Table.Cell>
                  <Table.Cell>
                    <span style={{ whiteSpace: 'nowrap' }}>
                      {formatDateTime(transactionData.update_time)}
                    </span>
                  </Table.Cell>
                </Table.Row>
                <Table.Row>
                  <Table.Cell>
                    <b>{dict.donationPage.summaryTable.amount}</b>
                  </Table.Cell>
                  <Table.Cell>
                    {`${transactionData.amount.value} ${transactionData.amount.currency_code}`}
                  </Table.Cell>
                </Table.Row>
                <Table.Row>
                  <Table.Cell>
                    <b>{dict.donationPage.summaryTable.status}</b>
                  </Table.Cell>
                  <Table.Cell>{transactionData.status}</Table.Cell>
                </Table.Row>
              </Table.Body>
            </Table>
            <Divider hidden />
            <Button content={dict.donationPage.buttons.close} onClick={onCloseBtnClick} />
          </div>
        )}
      </div>
    </MySection>
  )
}

export default hot(module)(
  connect((store: TStore) => ({
    environment: store.environment,
  }))(DonationPage)
)
