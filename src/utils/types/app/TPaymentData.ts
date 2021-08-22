type TPaymentData = {
  orderID: string
  update_time: string
  status: string
  amount: {
    value: string
    currency_code: string
  }
}

export default TPaymentData
