import { Header, Icon, Divider, Button, Popup } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import classNames from 'classnames'

import { Filter, IUser } from 'atw-shared/utils'
import { COUNTRY_FLAG_SIZE } from 'client/utils'
import { useGetCountries } from 'client/api'
import { Loader } from 'client/ui-building-blocks'
import { formatUsername } from 'client/helpers'
import { usePage, useAppContext } from 'client/hooks'

import {
  humanizeFromToNow,
  isAccountFull,
  isAccountConfirmed,
  getCountryFlagUrl,
  getAccountStatus,
} from 'client/services'

import Stats from './Stats/stats'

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
  const { navigateTo } = usePage()

  const { data: countries } = useGetCountries({})
  const { setBrowseQuestionsPageState, authUser } = useAppContext()

  const onUserQuestionsClick = () => {
    setBrowseQuestionsPageState(state => ({
      ...state,
      tabKey: Filter.Created,
      user: data.user,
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

  const displayFullAccountIcon = isProfileUserAuthUser && isAccountFull(accountStatus)

  const displayEmailConfirmedIcon =
    isProfileUserAuthUser && isAccountConfirmed(accountStatus)

  const enableGoToQuestionsButton =
    isAccountFull(accountStatus) && data?.count.questions > 0

  return (
    <>
      <Loader active={isLoading} />
      {!isLoading && (
        <div className={styles.infoRows}>
          <div className={styles.flex}>
            <div>
              <Header
                className={classNames(globalStyles.text, styles.username)}
                as="h3"
                content={formatUsername(data?.user.username)}
              />
            </div>
            {displayFullAccountIcon && (
              <div>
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
            )}
          </div>
          <div>
            <Popup
              inverted
              content={countryLabel}
              trigger={
                <img
                  src={src}
                  width={COUNTRY_FLAG_SIZE}
                  height={COUNTRY_FLAG_SIZE / 1.2}
                />
              }
              className={globalStyles.popup}
            />
          </div>
          <div className={styles.flex}>
            <div>
              <Header as="h4">
                <a
                  className={globalStyles.normalWeightText}
                  href={'mailto:' + data?.user.email}
                >
                  {data?.user.email}
                </a>
              </Header>
            </div>
            {displayEmailConfirmedIcon && (
              <div>
                <Popup
                  inverted
                  content={t('profilePage.badge.emailStatus.confirmed')}
                  trigger={
                    <Icon
                      name="check"
                      color="green"
                      className={styles.emailConfirmedIcon}
                    />
                  }
                  className={globalStyles.popup}
                />
              </div>
            )}
          </div>
          <div>
            <Header
              className={globalStyles.normalWeightText}
              as="h4"
              content={t('profilePage.badge.userSinceInfo', {
                timePassed: humanizeFromToNow(
                  data?.user.config.registeredAt,
                  i18n.language
                ),
              })}
            />
          </div>
          <Divider hidden />
          <Divider />
          <Stats count={data?.count} />
          <Divider section />
          <div className={globalStyles.centered}>
            <Button
              content={t('profilePage.buttons.goToQuestions')}
              disabled={!enableGoToQuestionsButton}
              onClick={onUserQuestionsClick}
              className={globalStyles.tertiaryBtn}
            />
          </div>
        </div>
      )}
    </>
  )
}

export default Badge
