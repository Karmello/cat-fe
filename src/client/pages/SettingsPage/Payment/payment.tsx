import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Button, Image, Divider } from 'semantic-ui-react'

import { State, STRIPE_HOME_PAGE } from 'client/utils'
import { getAssetUrl } from 'client/services'
import { useAppContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './payment.module.scss'

const Payment = () => {
  const { t } = useTranslation()
  const { authUser } = useAppContext()

  const { FULL_ACCOUNT_PAYMENT_LINK } = useSelector((state: State) => state.environment)

  const onMakePaymentBtnClick = () => {
    window.open(FULL_ACCOUNT_PAYMENT_LINK, '_blank')
  }

  const onTransactionDetailsBtnClick = () => {
    window.open(authUser.config.payment.data.object.receipt_url, '_blank')
  }

  return (
    <div style={{ margin: '0 auto', width: '350px' }}>
      <a rel="noreferrer" href={STRIPE_HOME_PAGE} target="_blank">
        <Image src={getAssetUrl('stripe-logo.png')} className={styles.img} />
      </a>
      <Divider hidden />
      <Divider hidden />
      <Divider hidden />
      <Divider section />
      <div style={{ textAlign: 'center' }}>
        <Button
          className={globalStyles.secondaryBtn}
          icon={authUser.config.payment ? 'check' : undefined}
          content={
            authUser.config.payment
              ? t('settingsPage.payment.buttons.seeTransactionDetails')
              : t('settingsPage.payment.buttons.makePayment')
          }
          onClick={
            authUser.config.payment ? onTransactionDetailsBtnClick : onMakePaymentBtnClick
          }
        />
      </div>
    </div>
  )
}

export default Payment
