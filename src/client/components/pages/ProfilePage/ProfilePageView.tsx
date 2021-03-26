import React from 'react'
import { Header, Segment, Icon, Grid, Placeholder, Button, Divider } from 'semantic-ui-react'

import { IUser } from 'shared/utils/index'
import { COUNTRY_FLAG_SIZE, TProfileData, PageKey } from 'utils/index'
import { UserAvatar, MyPageSection } from 'client/components/index'
import dict from 'dictionary/index'

type TProps = {
  profileData: TProfileData
  authUser: IUser
  src: string
  countryLabel: string
  onUserQuestionsClick: () => void
}

const ProfilePageView = (props: TProps) => {
  //
  const { profileData, authUser, src, countryLabel, onUserQuestionsClick } = props
  if (!authUser) return null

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
                      {authUser._id === profileData.user._id && profileData.user.active && (
                        <span
                          style={{ marginLeft: '5px' }}
                          title={dict.profilePage.badge.activatedIconTitle}
                        >
                          <Icon name="check circle outline" color="green" />
                        </span>
                      )}
                    </Header>
                    <Header.Subheader>
                      <a href={'mailto:' + profileData.user.email}>{profileData.user.email}</a>
                    </Header.Subheader>
                    <Header.Subheader>
                      {dict.profilePage.badge.userSinceInfo(profileData.user.registeredAt)}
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
                {profileData.user._id !== authUser._id && (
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
