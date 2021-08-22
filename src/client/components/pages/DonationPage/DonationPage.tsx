import React from 'react'
import { Image, Grid, Message } from 'semantic-ui-react'

import {
  PageKey,
  DONATION_DEFAULT_AMOUNT,
  DONATION_MIN_AMOUNT,
  DONATION_MAX_AMOUNT,
} from 'utils/index'

import { MyPageSection, PaymentForm } from 'client/components/index'
import dict from 'dictionary/index'
import paypalImage from 'src/assets/paypal.png'

const DonationPage = () => (
  <MyPageSection name={PageKey.DonationPage}>
    <Grid columns={2} stackable divided>
      <Grid.Column width={6}>
        <div style={{ display: 'flex', flexFlow: 'row wrap', justifyContent: 'space-evenly' }}>
          <div style={{ padding: '15px' }}>
            <Image
              src={paypalImage}
              size="medium"
              style={{ margin: '0 auto', maxWidth: '175px' }}
            />
          </div>
          <div style={{ padding: '15px' }}>
            <div style={{ maxWidth: '250px', margin: '0 auto' }}>
              <Message info content={dict.donationPage.info} />
            </div>
          </div>
        </div>
      </Grid.Column>
      <Grid.Column width={10}>
        <PaymentForm
          defaultAmount={DONATION_DEFAULT_AMOUNT}
          minAmount={DONATION_MIN_AMOUNT}
          maxAmount={DONATION_MAX_AMOUNT}
        />
      </Grid.Column>
    </Grid>
  </MyPageSection>
)

export default DonationPage
