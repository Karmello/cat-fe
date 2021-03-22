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
    'This application is 100% free of charges and ads, thus any voluntary financial support from your side would be very welcome.',
}
