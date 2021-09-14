import { Currency } from 'utils/index'

export default {
  header: 'Wsparcie finansowe',
  paragraphs: {
    thankYou: 'Dzięki !',
  },
  form: {
    fields: {
      amount: {
        label: (currency: Currency) => `Kwota (${currency})`,
      },
    },
  },
  buttons: {
    close: 'Zamknij',
  },
  summaryTable: {
    orderID: 'Numer transakcji',
    dateAndTime: 'Data i czas',
    amount: 'Kwota',
    status: 'Status',
  },
  info: 'Wielkie dzięki za każde dodatkowe wsparcie z waszej strony !',
  errorMsg: 'Coś poszło nie tak. Skontaktuj się z nami przez maila.',
}
