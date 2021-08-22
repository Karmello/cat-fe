import React from 'react'
import { Header, Segment, Icon, Grid, Placeholder, Button, Divider } from 'semantic-ui-react'

import { IUser } from 'shared/utils/index'
import { COUNTRY_FLAG_SIZE, TProfileData, PageKey, AccountStatus } from 'utils/index'
import { UserAvatar, MyPageSection } from 'client/components/index'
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
    <MyPageSection name={PageKey.ProfilePage}>
      <Grid columns={2} stackable>
        <Grid.Column width={6}>
          <UserAvatar customUserId={profileData && profileData.user._id} size="L" />
        </Grid.Column>
        <Grid.Column width={10}>
          <div style={{ maxWidth: '400px', margin: '0 auto' }}>
            {profileData ? (
              <Segment padded>
                <div style={{ display: 'flex' }}>
                  <div style={{ flex: 1 }}>
                    <Header>
                      <span style={{ textDecoration: 'underline' }}>
                        {profileData.user.username}
                      </span>
                      {authUser._id === profileData.user._id && authUser.config.payment && (
                        <span style={{ marginLeft: '5px', position: 'relative', bottom: '1px' }}>
                          <Icon
                            title={dict.profilePage.badge.fullAccount}
                            name="star"
                            color="yellow"
                          />
                        </span>
                      )}
                    </Header>
                    <Header.Subheader>
                      <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                        <div>
                          <a href={'mailto:' + profileData.user.email}>{profileData.user.email}</a>
                        </div>
                        <div>
                          {authUser._id === profileData.user._id && (
                            <span
                              style={{ marginLeft: '5px', position: 'relative', bottom: '3px' }}
                            >
                              {[AccountStatus.CONFIRMED, AccountStatus.PAID].includes(
                                currentAccountStatus
                              ) ? (
                                <Icon
                                  title={dict.profilePage.badge.emailStatus.confirmed}
                                  name="check circle outline"
                                  color="green"
                                  size="large"
                                />
                              ) : (
                                <Icon
                                  title={dict.profilePage.badge.emailStatus.notConfirmed}
                                  name="ban"
                                  color="red"
                                  size="large"
                                />
                              )}
                            </span>
                          )}
                        </div>
                      </div>
                    </Header.Subheader>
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
                      height={COUNTRY_FLAG_SIZE}
                      style={{ position: 'relative', top: '-8px' }}
                    />
                  </div>
                </div>
                {showGoToQuestionsButton && (
                  <>
                    <Divider section />
                    <div style={{ textAlign: 'center' }}>
                      <Button
                        color="blue"
                        label={{
                          basic: true,
                          color: 'blue',
                          pointing: 'left',
                          content: profileData.count.questions,
                        }}
                        content={dict.profilePage.buttons.goToQuestions}
                        onClick={onUserQuestionsClick}
                      />
                    </div>
                  </>
                )}
              </Segment>
            ) : (
              <Placeholder style={{ height: '50px' }}>
                <Placeholder.Image square />
              </Placeholder>
            )}
          </div>
        </Grid.Column>
      </Grid>
    </MyPageSection>
  )
}

export default ProfilePageView
