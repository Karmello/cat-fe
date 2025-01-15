import { useTranslation } from 'react-i18next'

import { Filter, IUser } from 'cat-shared/utils'
import { COUNTRY_FLAG_SIZE } from 'client/utils'
import { useGetCountries } from 'client/api'
import { useAppContext, usePage } from 'client/hooks'

import {
  AppDivider,
  AppHeader,
  AppImage,
  AppParagraph,
  AppPopup,
  AppGridLayout,
  AppButton,
} from 'client/ui-building-blocks'

import {
  humanizeFromToNow,
  isAccountConfirmed,
  getCountryFlagUrl,
  getAccountStatus,
  isAccountFull,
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
  const { navigateTo } = usePage()

  const { data: countries } = useGetCountries({})
  const { authUser, setBrowseQuestionsPageState } = useAppContext()

  const onUserQuestionsClick = () => {
    setBrowseQuestionsPageState(state => ({
      ...state,
      tabKey: Filter.Created,
      user: data?.user,
      pageNo: 1,
    }))
    navigateTo({ path: '/browse' })
  }

  const accountStatus = getAccountStatus(authUser)

  const countryLabel =
    data &&
    countries?.[i18n.language.toLowerCase()].find(
      item => item.value === data.user.country
    ).text

  const src = getCountryFlagUrl(data?.user)

  const isProfileUserAuthUser = authUser._id.toString() === data?.user._id.toString()

  const displayEmailConfirmedIcon =
    isProfileUserAuthUser && isAccountConfirmed(accountStatus)

  const timePassed = humanizeFromToNow(data?.user.config.registeredAt, i18n.language)

  const enableGoToQuestionsButton = isAccountFull(accountStatus)

  return (
    <>
      <div style={{ minHeight: '125px' }}>
        <AppHeader
          text={data?.user.username}
          size="xlarge"
          iconProps={
            displayEmailConfirmedIcon
              ? {
                  name: 'checked',
                  color: 'green',
                  popupText: t('profilePage.badge.emailStatus.confirmed'),
                  position: 'right',
                  size: 'large',
                }
              : null
          }
        />
        <AppParagraph
          text={timePassed ? t('profilePage.badge.userSinceInfo', { timePassed }) : ''}
          size="small"
          color="secondary"
        />
        <AppDivider size="xxsmall" />
        <AppPopup text={countryLabel} position="top center">
          <AppImage src={src} />
        </AppPopup>
      </div>
      <AppDivider size="small" />
      <AppButton
        text={t('profilePage.buttons.goToQuestions')}
        disabled={!enableGoToQuestionsButton}
        onClick={onUserQuestionsClick}
      />
    </>
  )
}

export default Badge
