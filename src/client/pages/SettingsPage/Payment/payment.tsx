import { Button, Image, Divider } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { State, STRIPE_HOME_PAGE } from 'client/utils'
import { useUrlManager } from 'client/hooks'
import { useSelector } from 'react-redux'

import globalStyles from 'src/client/styles/globals.module.scss'

const Payment = () => {
  const { t } = useTranslation()
  const { getAssetUrl } = useUrlManager()

  const user = useSelector((state: State) => state.api.user)
  const { FULL_ACCOUNT_PAYMENT_LINK } = useSelector((state: State) => state.environment)

  const onMakePaymentBtnClick = () => {
    window.open(FULL_ACCOUNT_PAYMENT_LINK, '_blank')
  }

  const onTransactionDetailsBtnClick = () => {
    window.open(user.config.payment.data.object.receipt_url, '_blank')
  }

  return (
    <div style={{ margin: '0 auto', width: '350px' }}>
      <a rel="noreferrer" href={STRIPE_HOME_PAGE} target="_blank">
        <Image
          src={getAssetUrl('stripe-logo.png')}
          style={{
            border: '1px solid grey',
            width: '350px',
            height: '85px',
            margin: '0 auto',
          }}
        />
      </a>
      <Divider hidden />
      <Divider hidden />
      <Divider hidden />
      <Divider section />
      <div style={{ textAlign: 'center' }}>
        <Button
          className={globalStyles.secondaryBtn}
          icon={user.config.payment ? 'check' : undefined}
          content={
            user.config.payment
              ? t('settingsPage.payment.buttons.seeTransactionDetails')
              : t('settingsPage.payment.buttons.makePayment')
          }
          onClick={
            user.config.payment ? onTransactionDetailsBtnClick : onMakePaymentBtnClick
          }
        />
      </div>
    </div>
  )
}

export default Payment
