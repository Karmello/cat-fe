import { State } from 'client/utils'

export default (state: State) => {
  const { configuration } = state
  let environment

  if (configuration && configuration.serverSideRendered) {
    environment = state.environment
  } else {
    environment = {
      AWS_BUCKET_URL: process.env.AWS_BUCKET_URL,
      RECAPTCHA_SITE_KEY: process.env.RECAPTCHA_SITE_KEY,
      DONATION_PAYMENT_LINK: process.env.DONATION_PAYMENT_LINK,
      FULL_ACCOUNT_PAYMENT_LINK: process.env.FULL_ACCOUNT_PAYMENT_LINK,
    }
  }

  return {
    environment,
    configuration: {
      ...state.configuration,
    },
  }
}
