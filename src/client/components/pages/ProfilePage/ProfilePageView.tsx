import React from 'react'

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

import { IUser, AccountStatus } from 'shared/utils/index'
import { COUNTRY_FLAG_SIZE, TProfileData, PageKey } from 'utils/index'
import { UserAvatar, MySection, MyDivider } from 'client/components/index'
import { formatNumber } from 'client/helpers/index'
import dict from 'dictionary/index'

type TProps = {
  currentAccountStatus: AccountStatus
  profileData: TProfileData
  authUser: IUser
  src: string
  countryLabel: string
  onUserQuestionsClick: () => void
}

const ProfilePageView = (props: TProps) => {
  //
  const {
    currentAccountStatus,
    profileData,
    authUser,
    src,
    countryLabel,
    onUserQuestionsClick,
  } = props

  if (!authUser) return null

  const showGoToQuestionsButton =
    currentAccountStatus === AccountStatus.PAID && profileData?.count.questions > 0

  return (
    <MySection name={PageKey.ProfilePage}>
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
                        {authUser._id === profileData.user._id && authUser.config.payment && (
                          <span style={{ marginLeft: '10px', position: 'relative', bottom: '4px' }}>
                            <Icon
                              title={dict.profilePage.badge.fullAccount}
                              name="star"
                              color="yellow"
                            />
                          </span>
                        )}
                      </Header>
                      <MyDivider />
                      <Header.Subheader>
                        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                          <div>
                            <a href={'mailto:' + profileData.user.email}>
                              {profileData.user.email}
                            </a>
                          </div>
                          <div>
                            {authUser._id === profileData.user._id && (
                              <span
                                style={{ marginLeft: '7px', position: 'relative', top: '-2px' }}
                              >
                                {[AccountStatus.CONFIRMED, AccountStatus.PAID].includes(
                                  currentAccountStatus
                                ) && (
                                  <Icon
                                    title={dict.profilePage.badge.emailStatus.confirmed}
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
                      <MyDivider />
                      <Header.Subheader>
                        {dict.profilePage.badge.userSinceInfo(profileData.user.config.registeredAt)}
                      </Header.Subheader>
                    </div>
                    <div>
                      <img
                        src={src}
                        title={countryLabel}
                        alt={countryLabel}
                        width={COUNTRY_FLAG_SIZE}
                        height={COUNTRY_FLAG_SIZE / 1.5}
                        style={{ position: 'relative', top: '-8px', border: '1px dotted' }}
                      />
                    </div>
                  </div>
                </Segment>
                <Divider hidden section />
                <Statistic.Group size="tiny" widths="2" color="yellow">
                  <Statistic>
                    <Statistic.Value>{formatNumber(profileData.count.questions)}</Statistic.Value>
                    <Statistic.Label>
                      <div style={{ marginTop: '10px' }}>
                        {
                          dict.homePage.stats.question[
                            profileData.count.questions === 1 ? 'singular' : 'plural'
                          ]
                        }
                      </div>
                    </Statistic.Label>
                  </Statistic>
                  <Statistic>
                    <Statistic.Value>{formatNumber(profileData.count.answers)}</Statistic.Value>
                    <Statistic.Label>
                      <div style={{ marginTop: '10px' }}>
                        {
                          dict.homePage.stats.answer[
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
                        content={dict.profilePage.buttons.goToQuestions}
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
          <UserAvatar customUserId={profileData && profileData.user._id} size="L" />
        </Grid.Column>
      </Grid>
    </MySection>
  )
}

export default ProfilePageView
