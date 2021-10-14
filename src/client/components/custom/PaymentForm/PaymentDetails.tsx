import React from 'react'
import { Divider, Icon, Table, Header, Button } from 'semantic-ui-react'
import { format } from 'date-fns'

import { DATE_TIME_FORMAT, IPayment } from 'shared/utils/index'
import dict from 'dictionary/index'

type TProps = {
  paymentData: IPayment
  setPaymentData: (data: IPayment) => void
  showCloseButton: boolean
}

export default ({ paymentData, setPaymentData, showCloseButton }: TProps) => {
  //
  const onCloseBtnClick = () => setPaymentData(null)

  return (
    <div style={{ textAlign: 'center', maxWidth: '400px', margin: '0 auto' }}>
      <Icon name="check circle outline" color="green" size="huge" />
      {/* <Header as="h3" content={dict.donationPage.paragraphs.thankYou} />
      <Divider hidden />
      <Table basic="very" celled>
        <Table.Body>
          <Table.Row>
            <Table.Cell>
              <b>{dict.donationPage.summaryTable.orderID}</b>
            </Table.Cell>
            <Table.Cell>{paymentData.id}</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>
              <b style={{ whiteSpace: 'nowrap' }}>{dict.donationPage.summaryTable.dateAndTime}</b>
            </Table.Cell>
            <Table.Cell>
              <span style={{ whiteSpace: 'nowrap' }}>
                {format(
                  new Date(paymentData.purchase_units[0].payments.captures[0].update_time),
                  DATE_TIME_FORMAT
                )}
              </span>
            </Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>
              <b>{dict.donationPage.summaryTable.amount}</b>
            </Table.Cell>
            <Table.Cell>
              {`${paymentData.purchase_units[0].payments.captures[0].amount.value} ${paymentData.purchase_units[0].payments.captures[0].amount.currency_code}`}
            </Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>
              <b>{dict.donationPage.summaryTable.status}</b>
            </Table.Cell>
            <Table.Cell>{paymentData.status}</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
      {showCloseButton && (
        <>
          <Divider hidden />
          <Button content={dict.donationPage.buttons.close} onClick={onCloseBtnClick} />
        </>
      )} */}
    </div>
  )
}
