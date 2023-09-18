import { useTranslation } from 'react-i18next'
import { Button, Image, Divider } from 'client/semantic-imports'

import { STRIPE_HOME_PAGE } from 'client/utils'
import { getAssetUrl } from 'client/services'
import { useAppContext, useEnvContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './payment.module.scss'

const Payment = () => {
  const { t } = useTranslation()
  const { fullAccountPaymentLink } = useEnvContext()
  const { authUser } = useAppContext()

  const onMakePaymentBtnClick = () => {
    window.open(fullAccountPaymentLink, '_blank')
  }

  const onTransactionDetailsBtnClick = () => {
    window.open(authUser.config.payment.data.object.receipt_url, '_blank')
  }

  return (
    <div style={{ margin: '0 auto', width: '350px' }}>
      <a rel="noreferrer" href={STRIPE_HOME_PAGE} target="_blank">
        <Image
          src={getAssetUrl('stripe-logo.png')}
          width="350px"
          height="85px"
          className={styles.img}
        />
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
