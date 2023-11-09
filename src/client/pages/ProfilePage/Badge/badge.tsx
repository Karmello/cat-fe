import { useTranslation } from 'react-i18next'

import { IUser } from 'atw-shared/utils'
import { COUNTRY_FLAG_SIZE } from 'client/utils'
import { useGetCountries } from 'client/api'
import { useAppContext } from 'client/hooks'
import { AppHeader, AppImage, AppParagraph, AppPopup } from 'client/ui-building-blocks'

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

  const timePassed = humanizeFromToNow(data?.user.config.registeredAt, i18n.language)

  return (
    <>
      <AppHeader
        text={data?.user.username}
        size="xlarge"
        iconName={displayFullAccountIcon ? 'fullAccount' : null}
        iconColor="yellow"
        iconPopupText={t('profilePage.badge.fullAccount')}
        loading={isLoading}
        dividing
        marginBottom="small"
        rightSlot={
          <AppPopup text={countryLabel} position="top right">
            <AppImage src={src} height={COUNTRY_FLAG_SIZE + 'px'} />
          </AppPopup>
        }
      />
      <AppHeader
        text={data?.user.email}
        iconName={displayEmailConfirmedIcon ? 'checked' : null}
        iconColor="green"
        iconPopupText={t('profilePage.badge.emailStatus.confirmed')}
        onClick={() => {
          window.location.href = 'mailto:' + data?.user.email
        }}
        loading={isLoading}
        marginBottom="xxsmall"
      />
      <AppParagraph
        text={timePassed ? t('profilePage.badge.userSinceInfo', { timePassed }) : ''}
        size="small"
        color="secondary"
        loading={isLoading}
        marginBottom="xsmall"
      />
    </>
  )
}

export default Badge
