import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import { hot } from 'react-hot-loader'
import { PayPalButton } from 'react-paypal-button-v2'
import { Form, Divider, Icon, Table, Header, Button, Image, Grid, Message } from 'semantic-ui-react'
import { Formik } from 'formik'

import {
  PageKey,
  REQUEST_DELAY,
  TStore,
  DONATION_DEFAULT_AMOUNT,
  DONATION_MIN_AMOUNT,
  DONATION_MAX_AMOUNT,
} from 'utils/index'

import { Env } from 'shared/utils/index'
import { MyPageSection } from 'client/components/index'
import { handleError, formatDateTime } from 'client/helpers/index'
import { checkPresence, checkNumber } from 'client/validation/index'
import dict from 'dictionary/index'
import paypalImage from 'src/assets/paypal.png'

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

const DonationPage = ({ environment }) => {
  //
  useEffect(() => {
    const input = document.getElementById('donationForm').getElementsByTagName('input')[0]
    const listener = (e: KeyboardEvent) => /[,.+-]/.test(e.key) && e.preventDefault()
    input.addEventListener('keypress', listener)
    return () => input.removeEventListener('keypress', listener)
  }, [])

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
    <MyPageSection name={PageKey.DonationPage}>
      <Grid columns={2} stackable divided>
        <Grid.Column width={6}>
          <div style={{ display: 'flex', flexFlow: 'row wrap', justifyContent: 'space-evenly' }}>
            <div style={{ padding: '15px' }}>
              <Image
                src={paypalImage}
                size="medium"
                style={{ margin: '0 auto', maxWidth: '175px' }}
              />
            </div>
            <div style={{ padding: '15px' }}>
              <div style={{ maxWidth: '250px', margin: '0 auto' }}>
                <Message info content={dict.donationPage.info} style={{ textAlign: 'justify' }} />
              </div>
            </div>
          </div>
        </Grid.Column>
        <Grid.Column width={10}>
          {!transactionData && (
            <div id="donationForm" style={{ maxWidth: '250px', margin: '0 auto' }}>
              <Formik
                initialValues={{ amount: DONATION_DEFAULT_AMOUNT }}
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
                          min={DONATION_MIN_AMOUNT}
                          max={DONATION_MAX_AMOUNT}
                          placeholder={`${DONATION_MIN_AMOUNT} - ${DONATION_MAX_AMOUNT}`}
                          value={values.amount}
                          onChange={(e, data) => {
                            setFieldValue('amount', data.value)
                            setFieldError(
                              'amount',
                              checkPresence(data.value) ||
                                checkNumber(DONATION_MIN_AMOUNT, DONATION_MAX_AMOUNT)(data.value) ||
                                undefined
                            )
                          }}
                          error={handleError(errors, 'amount')}
                        />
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
                          }}
                        />
                      </div>
                    </>
                  )
                }}
              </Formik>
            </div>
          )}
          {transactionData && (
            <div style={{ textAlign: 'center', maxWidth: '400px', margin: '0 auto' }}>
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
        </Grid.Column>
      </Grid>
    </MyPageSection>
  )
}

export default hot(module)(
  connect((store: TStore) => ({
    environment: store.environment,
  }))(DonationPage)
)
