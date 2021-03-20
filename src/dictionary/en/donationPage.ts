export default {
  header: 'Donation',
  paragraphs: {
    thankYou: (name: string) => `Thank you ${name} !`,
  },
  form: {
    fields: {
      amount: {
        label: 'Amount (USD)',
      },
    },
  },
  buttons: {
    close: 'Close',
  },
  summaryTable: {
    orderID: 'order ID',
    dateAndTime: 'date & time',
    amount: 'amount',
    status: 'status',
  },
}
