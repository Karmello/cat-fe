import { Header, Icon, Divider, Popup } from 'client/semantic-imports'
import { useTranslation } from 'react-i18next'
import classNames from 'classnames'

import { IUser } from 'atw-shared/utils'
import { COUNTRY_FLAG_SIZE } from 'client/utils'
import { useGetCountries } from 'client/api'
import { formatUsername } from 'client/helpers'
import { useAppContext } from 'client/hooks'
import { AppImage, AppLoader } from 'client/ui-building-blocks'

import {
  humanizeFromToNow,
  isAccountFull,
  isAccountConfirmed,
  getCountryFlagUrl,
  getAccountStatus,
} from 'client/services'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './badge.module.scss'

type Props = {
  data: {
    count: {
      questions: number
      answers: number
    }
    user: IUser
  }
  isLoading: boolean
}

const Badge = ({ data, isLoading }: Props) => {
  const { t, i18n } = useTranslation()

  const { data: countries } = useGetCountries({})
  const { authUser } = useAppContext()

  const accountStatus = getAccountStatus(authUser)

  const countryLabel =
    data &&
    countries?.[i18n.language.toLowerCase()].find(
      item => item.value === data.user.country
    ).text

  const src = getCountryFlagUrl(data?.user)

  const isProfileUserAuthUser = authUser._id.toString() === data?.user._id.toString()

  const displayFullAccountIcon = isProfileUserAuthUser && isAccountFull(accountStatus)

  const displayEmailConfirmedIcon =
    isProfileUserAuthUser && isAccountConfirmed(accountStatus)

  return (
    <div className={styles.infoRows}>
      <AppLoader active={isLoading} size="tiny" />
      <div style={{ visibility: !isLoading ? 'visible' : 'hidden' }}>
        <Popup
          inverted
          content={countryLabel}
          trigger={
            <AppImage
              src={src}
              width={COUNTRY_FLAG_SIZE + 'px'}
              height={COUNTRY_FLAG_SIZE / 1.2 + 'px'}
            />
          }
          className={globalStyles.popup}
        />
      </div>
      <Divider hidden />
      <div className={styles.flex}>
        <div>
          <Header
            className={classNames(globalStyles.text, styles.username)}
            as="h3"
            content={formatUsername(data?.user.username)}
          />
        </div>
        <div style={{ visibility: displayFullAccountIcon ? 'visible' : 'hidden' }}>
          <Popup
            inverted
            content={t('profilePage.badge.fullAccount')}
            trigger={
              <Icon
                name="star"
                color="yellow"
                size="large"
                className={styles.fullAccountIcon}
              />
            }
            className={globalStyles.popup}
          />
        </div>
      </div>
      <div className={styles.flex}>
        <div>
          <a
            className={globalStyles.normalWeightText}
            href={'mailto:' + data?.user.email}
          >
            {data?.user.email}
          </a>
        </div>
        <div style={{ visibility: displayEmailConfirmedIcon ? 'visible' : 'hidden' }}>
          <Popup
            inverted
            content={t('profilePage.badge.emailStatus.confirmed')}
            trigger={
              <Icon name="check" color="green" className={styles.emailConfirmedIcon} />
            }
            className={globalStyles.popup}
          />
        </div>
      </div>
      <div style={{ visibility: !isLoading ? 'visible' : 'hidden' }}>
        <p className={globalStyles.grayText}>
          {t('profilePage.badge.userSinceInfo', {
            timePassed: humanizeFromToNow(data?.user.config.registeredAt, i18n.language),
          })}
        </p>
      </div>
    </div>
  )
}

export default Badge
