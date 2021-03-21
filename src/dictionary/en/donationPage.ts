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
  info:
    'This application is free of any charges and has no stupid, ugly ads. Any financial support from your side is very welcome.',
}
