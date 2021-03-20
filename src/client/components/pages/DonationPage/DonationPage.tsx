import React, { useEffect, useState } from 'react'

import DonationPageView from './DonationPageView'

export default () => {
  //
  const [actions, setActions] = useState(null)

  useEffect(() => {
    const message = document.querySelector('#smart-button-container #message') as HTMLInputElement
    const amount = document.querySelector('#smart-button-container #amount') as HTMLInputElement

    let purchase_units = [{ amount: { value: '' }, description: '' }]

    window.paypal
      .Buttons({
        style: {
          color: 'gold',
          shape: 'rect',
          label: 'paypal',
          layout: 'vertical',
        },
        onInit: function (data, actions) {
          actions.disable()
          setActions(actions)
        },
        onClick: function () {
          purchase_units[0].amount.value = amount.value
          purchase_units[0].description = message.value
        },
        createOrder: function (data, actions) {
          return actions.order.create({ purchase_units })
        },
        onApprove: function (data, actions) {
          return actions.order.capture().then(function (details) {
            alert('Transaction completed by ' + details.payer.name.given_name + '!')
          })
        },
        onError: function (err) {
          console.log(err)
        },
      })
      .render('#paypal-button-container')
  }, [])

  return <DonationPageView actions={actions} />
}
