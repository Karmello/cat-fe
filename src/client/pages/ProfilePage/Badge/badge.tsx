import { useTranslation } from 'react-i18next'

import {
  Divider,
  FlexContainer,
  Heading,
  Icon,
  Image,
  Paragraph,
  Popup,
} from '@karmello/ui-bb'

import {
  humanizeFromToNow,
  isAccountConfirmed,
  getCountryFlagUrl,
  getAccountStatus,
} from 'client/services'

import { useAppContext } from 'client/hooks'
import { useGetCountries } from 'client/api'
import { TGetUserData } from 'client/api/useGetUser/useGetUser'

const Badge = ({ data }: TGetUserData) => {
  const { t, i18n } = useTranslation('cat')

  const { data: countries } = useGetCountries()
  const { authUser } = useAppContext()

  const accountStatus = getAccountStatus(authUser)

  const countryLabel =
    data &&
    countries?.[i18n.language.toLowerCase()].find(
      (item: { value: string }) => item.value === data.user.country
    ).text

  const src = getCountryFlagUrl(data?.user)

  const isProfileUserAuthUser = authUser._id.toString() === data?.user._id.toString()

  const displayEmailConfirmedIcon =
    isProfileUserAuthUser && isAccountConfirmed(accountStatus)

  const timePassed = humanizeFromToNow(data?.user.config.registeredAt, i18n.language)

  return (
    <>
      <FlexContainer
        hGapSize="xxl_micro"
        style={{ alignItems: 'flex-end', flexWrap: 'nowrap' }}
      >
        <Heading size="xl">{data?.user.username}</Heading>
        <Popup text={countryLabel} position="top left">
          <Image src={src} height="30px" />
        </Popup>
        {displayEmailConfirmedIcon ? (
          <Popup text={t('profilePage.badge.emailStatus.confirmed')}>
            <Icon name="check" size="xl" color="success" />
          </Popup>
        ) : null}
      </FlexContainer>
      <Divider size="s_micro" />
      <Paragraph size="s">
        {t('profilePage.badge.userSinceInfo', { timePassed })}
      </Paragraph>
    </>
  )
}

export default Badge
