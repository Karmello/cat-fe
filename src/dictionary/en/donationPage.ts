import { Currency } from 'utils/index'

export default {
  header: 'Donation',
  paragraphs: {
    thankYou: 'Thank you !',
  },
  form: {
    fields: {
      amount: {
        label: (currency: Currency) => `Amount (${currency})`,
      },
    },
  },
  buttons: {
    close: 'Close',
  },
  summaryTable: {
    orderID: 'Order ID',
    dateAndTime: 'Date & time',
    amount: 'Amount',
    status: 'Status',
  },
  info: 'Thank you for any voluntary financial support from your side !',
  errorMsg: 'Something went wrong. Please contact us via email as soon as possible.',
}
