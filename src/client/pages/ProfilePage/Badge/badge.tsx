import { Header, Icon, Divider, Segment, Button, Popup } from 'semantic-ui-react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'

import { Filter, IUser } from 'atw-shared/utils'
import { COUNTRY_FLAG_SIZE, PageKey, State } from 'client/utils'
import { useDate, useUrlManager, usePage, useStoreData } from 'client/hooks'
import { useGetCountries } from 'client/api'
import { setPageState } from 'client/store/actions'
import { Loader } from 'client/components'
import { formatUsername } from 'client/helpers'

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
  const dispatch = useDispatch()
  const { passedSince } = useDate()
  const { navigateTo } = usePage()
  const { getCountryFlagUrl } = useUrlManager()
  const { isAccountFull, isAccountConfirmed } = useStoreData()

  const { data: countries } = useGetCountries({})

  const authUser = useSelector((state: State) => state.api.user)
  const { accountStatus } = useSelector((state: State) => state.app)

  const countryLabel =
    data &&
    countries?.[i18n.language.toLowerCase()].find(
      item => item.value === data.user.country
    ).textFull

  const src = getCountryFlagUrl(data?.user)
  const showGoToQuestionsButton =
    isAccountFull(accountStatus) && data?.count.questions > 0

  const isProfileUserAuthUser = authUser._id.toString() === data?.user._id.toString()

  const onUserQuestionsClick = () => {
    dispatch(
      setPageState(PageKey.BrowseQuestionsPage, {
        tab: Filter.Created,
        user: {
          id: data.user._id.toString(),
          username: data.user.username,
        },
        pageNo: 1,
      })
    )
    navigateTo({ path: '/browse', blockIfReqOn: true })
  }

  return (
    <Segment padded className={styles.container}>
      <Loader active={isLoading} />
      {!isLoading && (
        <>
          <div className={styles.userInfoSection}>
            <div>
              <Header as="h3">
                <span className={globalStyles.text}>
                  {formatUsername(data?.user.username)}
                </span>
                {isProfileUserAuthUser && authUser.config.payment && (
                  <span className={styles.fullAccountIconContainer}>
                    <Popup
                      inverted
                      content={t('profilePage.badge.fullAccount')}
                      trigger={<Icon name="star" color="yellow" />}
                      className={globalStyles.popup}
                    />
                  </span>
                )}
              </Header>
              <div className={styles.emailInfoContainer}>
                <div>
                  <a href={'mailto:' + data?.user.email}>{data?.user.email}</a>
                </div>
                <div>
                  {isProfileUserAuthUser && (
                    <span className={styles.emailConfirmedIconContainer}>
                      {isAccountConfirmed(accountStatus) && (
                        <Popup
                          inverted
                          content={t('profilePage.badge.emailStatus.confirmed')}
                          trigger={<Icon name="check" color="green" />}
                          className={globalStyles.popup}
                        />
                      )}
                    </span>
                  )}
                </div>
              </div>
              <div className={globalStyles.text}>
                {t('profilePage.badge.userSinceInfo', {
                  timePassed: passedSince(data?.user.config.registeredAt, i18n.language),
                })}
              </div>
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
                    className={styles.flagImg}
                  />
                }
                className={globalStyles.popup}
              />
            </div>
          </div>
          <Divider section />
          <Stats count={data?.count} />
          {showGoToQuestionsButton && (
            <>
              <Divider section />
              <div className={styles.btnContainer}>
                <Button
                  content={t('profilePage.buttons.goToQuestions')}
                  onClick={onUserQuestionsClick}
                  className={globalStyles.secondaryBtn}
                />
              </div>
            </>
          )}
        </>
      )}
    </Segment>
  )
}

export default Badge
