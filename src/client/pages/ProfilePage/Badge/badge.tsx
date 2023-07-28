import { Header, Icon, Divider, Segment, Button, Loader, Popup } from 'semantic-ui-react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'

import { Filter, IUser } from 'atw-shared/utils'
import { COUNTRY_FLAG_SIZE, PageKey, State } from 'client/utils'
import { useDate, useUrlManager, usePage, useStoreData } from 'client/hooks'
import { useGetCountries } from 'client/api'
import { setPageState } from 'client/store/actions'

import Stats from './Stats/stats'

import globalStyles from 'src/client/styles/globals.module.scss'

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
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { passedSince } = useDate()
  const { navigateTo } = usePage()
  const { getCountryFlagUrl } = useUrlManager()
  const { isAccountFull, isAccountConfirmed } = useStoreData()
  const { APP_LANG } = useSelector((state: State) => state.environment)

  const { data: countries } = useGetCountries({})

  const user = useSelector((state: State) => state.api.user)
  const { accountStatus } = useSelector((state: State) => state.app)

  const countryLabel =
    data && countries?.find(item => item.value === data.user.country).text

  const src = getCountryFlagUrl(data?.user)
  const showGoToQuestionsButton =
    isAccountFull(accountStatus) && data?.count.questions > 0

  const onUserQuestionsClick = () => {
    dispatch(
      setPageState(PageKey.BrowseQuestionsPage, {
        tab: Filter.Created,
        user: {
          id: data.user._id.toString(),
          username: data.user.username,
        },
      })
    )
    navigateTo({ path: '/browse', blockIfReqOn: true })
  }

  return (
    <Segment padded>
      {isLoading && (
        <div style={{ margin: 25 }}>
          <Loader active />
        </div>
      )}
      {!isLoading && (
        <>
          <div style={{ display: 'flex' }}>
            <div style={{ flex: 1 }}>
              <Header>
                <span style={{ textDecoration: 'underline' }}>{data?.user.username}</span>
                {user._id === data?.user._id && user.config.payment && (
                  <span
                    style={{
                      marginLeft: '7px',
                      position: 'relative',
                      bottom: '1px',
                    }}
                  >
                    <Popup
                      inverted
                      content={t('profilePage.badge.fullAccount')}
                      trigger={<Icon name="star" color="yellow" />}
                    />
                  </span>
                )}
              </Header>
              <Header.Subheader>
                <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                  <div>
                    <a href={'mailto:' + data?.user.email}>{data?.user.email}</a>
                  </div>
                  <div>
                    {user._id === data?.user._id && (
                      <span
                        style={{
                          marginLeft: '7px',
                          position: 'relative',
                          top: '-2px',
                        }}
                      >
                        {isAccountConfirmed(accountStatus) && (
                          <Popup
                            inverted
                            content={t('profilePage.badge.emailStatus.confirmed')}
                            trigger={<Icon name="check" color="green" size="large" />}
                          />
                        )}
                      </span>
                    )}
                  </div>
                </div>
              </Header.Subheader>
              <Header.Subheader style={{ marginTop: 5 }}>
                {t('profilePage.badge.userSinceInfo', {
                  timePassed: passedSince(data?.user.config.registeredAt, APP_LANG),
                })}
              </Header.Subheader>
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
                    style={{
                      position: 'relative',
                      top: '-8px',
                    }}
                  />
                }
              />
            </div>
          </div>
          <Divider section />
          <Stats count={data?.count} />
          {showGoToQuestionsButton && (
            <>
              <Divider section />
              <div style={{ textAlign: 'center' }}>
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
