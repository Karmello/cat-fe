import { useTranslation } from 'react-i18next'

import { IUser } from 'atw-shared/utils'
import { COUNTRY_FLAG_SIZE } from 'client/utils'
import { useGetCountries } from 'client/api'
import { formatUsername } from 'client/helpers'
import { useAppContext } from 'client/hooks'

import {
  AppDivider,
  AppHeader,
  AppImage,
  AppLoader,
  AppParagraph,
  AppPopup,
} from 'client/ui-building-blocks'

import {
  humanizeFromToNow,
  isAccountFull,
  isAccountConfirmed,
  getCountryFlagUrl,
  getAccountStatus,
} from 'client/services'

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
    <>
      {/* <AppLoader active={isLoading} size="tiny" /> */}
      <AppHeader
        text={formatUsername(data?.user.username)}
        size="double_extra_large"
        iconName={displayFullAccountIcon ? 'fullAccount' : null}
        iconColor="yellow"
        iconPopupText={t('profilePage.badge.fullAccount')}
      />
      <AppDivider />
      <AppHeader
        text={data?.user.email}
        iconName={displayEmailConfirmedIcon ? 'checked' : null}
        iconColor="green"
        iconPopupText={t('profilePage.badge.emailStatus.confirmed')}
        onClick={() => {
          window.location.href = 'mailto:' + data?.user.email
        }}
      />
      <AppDivider size="extra_small" />
      <AppParagraph
        text={t('profilePage.badge.userSinceInfo', {
          timePassed: humanizeFromToNow(data?.user.config.registeredAt, i18n.language),
        })}
        color="secondary"
      />
      <AppDivider size="small" />
      <AppPopup text={countryLabel}>
        <AppImage
          src={src}
          width={COUNTRY_FLAG_SIZE + 'px'}
          height={COUNTRY_FLAG_SIZE + 'px'}
        />
      </AppPopup>
    </>
  )
}

export default Badge
