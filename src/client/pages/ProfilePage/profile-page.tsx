import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import qs from 'qs'

import {
  Header,
  Segment,
  Icon,
  Grid,
  Placeholder,
  Button,
  Divider,
  Statistic,
} from 'semantic-ui-react'

import { Filter, SortBy, AccountStatus } from 'atw-shared/utils'
import { FormName, COUNTRY_FLAG_SIZE, ProfileData, PageKey } from 'client/utils'
import { readUserRequest } from 'client/http'
import { storeFormState } from 'client/store/actions'
import { UserAvatar, SectionContainer } from 'client/components'
import { formatNumber } from 'client/helpers'

import {
  useStoreData,
  usePage,
  useDate,
  useUrlManager,
  useAvatarBlobs,
  useGetCountries,
} from 'client/hooks'

import { getCountryFlagUrl } from './helpers'

const ProfilePage = () => {
  const { t } = useTranslation()
  const { passedSince } = useDate()
  const { getPageByKey, navigateTo } = usePage()
  const { getUserAvatarUrl } = useUrlManager()
  const { remove } = useAvatarBlobs()
  const { data: countries } = useGetCountries()

  const {
    app: { currentAccountStatus },
    api: { user },
  } = useStoreData()

  const dispatch = useDispatch()
  const { pathname, search } = useLocation()

  const [profileData, seProfileData] = useState<ProfileData>(null)

  useEffect(() => {
    const pagePath = getPageByKey(PageKey.ProfilePage).path

    if (pathname === pagePath) {
      const { _id } = qs.parse(search.substring(1))
      remove(getUserAvatarUrl(user._id.toString()))
      readUserRequest(_id as string).then(
        res => seProfileData(res.data),
        () => seProfileData(null)
      )
    }
    return () => seProfileData(null)
  }, [dispatch, pathname, search])

  const onUserQuestionsClick = () => {
    const values = {
      filter: Filter.Created,
      sortBy: SortBy.DateCreated,
      userFilter: null,
    }
    if (profileData.user._id !== user._id) {
      values.userFilter = {
        _id: profileData.user._id,
        username: profileData.user.username,
      }
    }
    dispatch(storeFormState(FormName.BrowseQuestionsForm, values))
    navigateTo(PageKey.BrowseQuestionsPage)
  }

  const countryLabel =
    profileData && countries?.find(item => item.value === profileData.user.country).text

  const src = profileData && getCountryFlagUrl(profileData.user)

  const showGoToQuestionsButton =
    currentAccountStatus === AccountStatus.PAID && profileData?.count.questions > 0

  if (!user) return null

  return (
    <SectionContainer name={PageKey.ProfilePage}>
      <Grid columns={2} stackable>
        <Grid.Column width={10}>
          <div style={{ maxWidth: '400px', margin: '0 auto' }}>
            {profileData ? (
              <>
                <Segment padded>
                  <div style={{ display: 'flex' }}>
                    <div style={{ flex: 1 }}>
                      <Header>
                        <span style={{ textDecoration: 'underline' }}>
                          {profileData.user.username}
                        </span>
                        {user._id === profileData.user._id && user.config.payment && (
                          <span
                            style={{
                              marginLeft: '7px',
                              position: 'relative',
                              bottom: '1px',
                            }}
                          >
                            <Icon
                              title={t('profilePage.badge.fullAccount')}
                              name="star"
                              color="yellow"
                            />
                          </span>
                        )}
                      </Header>
                      <Header.Subheader>
                        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                          <div>
                            <a href={'mailto:' + profileData.user.email}>
                              {profileData.user.email}
                            </a>
                          </div>
                          <div>
                            {user._id === profileData.user._id && (
                              <span
                                style={{
                                  marginLeft: '7px',
                                  position: 'relative',
                                  top: '-2px',
                                }}
                              >
                                {[AccountStatus.CONFIRMED, AccountStatus.PAID].includes(
                                  currentAccountStatus
                                ) && (
                                  <Icon
                                    title={t('profilePage.badge.emailStatus.confirmed')}
                                    name="check"
                                    color="green"
                                    size="large"
                                  />
                                )}
                              </span>
                            )}
                          </div>
                        </div>
                      </Header.Subheader>
                      <Header.Subheader style={{ marginTop: 5 }}>
                        {t('profilePage.badge.userSinceInfo', {
                          timePassed: passedSince(profileData.user.config.registeredAt),
                        })}
                      </Header.Subheader>
                    </div>
                    <div>
                      <img
                        src={src}
                        title={countryLabel}
                        alt={countryLabel}
                        width={COUNTRY_FLAG_SIZE}
                        height={COUNTRY_FLAG_SIZE / 1.5}
                        style={{
                          position: 'relative',
                          top: '-8px',
                          border: '1px dotted',
                        }}
                      />
                    </div>
                  </div>
                </Segment>
                <Divider hidden section />
                <Statistic.Group size="tiny" widths="2" color="yellow">
                  <Statistic>
                    <Statistic.Value>
                      {formatNumber(profileData.count.questions)}
                    </Statistic.Value>
                    <Statistic.Label>
                      <div style={{ marginTop: '10px' }}>
                        {
                          t('profilePage.stats.question', { returnObjects: true })[
                            profileData.count.questions === 1 ? 'singular' : 'plural'
                          ]
                        }
                      </div>
                    </Statistic.Label>
                  </Statistic>
                  <Statistic>
                    <Statistic.Value>
                      {formatNumber(profileData.count.answers)}
                    </Statistic.Value>
                    <Statistic.Label>
                      <div style={{ marginTop: '10px' }}>
                        {
                          t('profilePage.stats.answer', { returnObjects: true })[
                            profileData.count.answers === 1 ? 'singular' : 'plural'
                          ]
                        }
                      </div>
                    </Statistic.Label>
                  </Statistic>
                </Statistic.Group>
                <Divider section />
                {showGoToQuestionsButton && (
                  <>
                    <div style={{ textAlign: 'center' }}>
                      <Button
                        color="blue"
                        content={t('profilePage.buttons.goToQuestions')}
                        onClick={onUserQuestionsClick}
                      />
                    </div>
                    <Divider hidden />
                  </>
                )}
              </>
            ) : (
              <Placeholder style={{ height: '50px' }}>
                <Placeholder.Image square />
              </Placeholder>
            )}
          </div>
        </Grid.Column>
        <Grid.Column width={6}>
          <UserAvatar
            customUserId={profileData && profileData.user._id.toString()}
            size="L"
          />
        </Grid.Column>
      </Grid>
    </SectionContainer>
  )
}

export default ProfilePage
