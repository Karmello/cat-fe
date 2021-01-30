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

import { IUser } from 'shared/utils/index'
import { COUNTRY_FLAG_SIZE, TProfileData } from 'utils/index'
import { UserAvatar } from 'client/components/index'
import dict from 'dictionary/index'

type TProps = {
  profileData: TProfileData
  authUser: IUser
  src: string
  countryLabel: string
  onUserQuestionsClick: () => void
}

const View = (props: TProps) => {
  //
  const { profileData, authUser, src, countryLabel, onUserQuestionsClick } = props
  if (!authUser) return null

  return (
    <>
      <Segment tertiary>
        <Header as="h4">
          <div style={{ position: 'relative', top: '2px' }}>
            <Icon name="user" color="blue" />
            {dict.profilePage.header}
          </div>
        </Header>
      </Segment>
      <Divider hidden />
      <Segment padded>
        <Grid columns={2} stackable centered>
          <Grid.Column width={6}>
            <UserAvatar customUserId={profileData && profileData.user._id} size="L" />
          </Grid.Column>
          <Grid.Column width={10}>
            {profileData ? (
              <div style={{ maxWidth: '350px', margin: '0 auto' }}>
                <Segment>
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
                        {dict.profilePage.badge.userSinceInfo(profileData.user.timestamp)}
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
                  <Divider />
                  <Statistic.Group size="tiny" widths="5" color="yellow">
                    <Statistic>
                      <Statistic.Value>{profileData.count.questions}</Statistic.Value>
                      <Statistic.Label>{dict.profilePage.stats.questions}</Statistic.Label>
                    </Statistic>
                  </Statistic.Group>
                  {profileData.user._id !== authUser._id && (
                    <>
                      <Divider />
                      <div style={{ textAlign: 'center' }}>
                        <Button color="blue" onClick={onUserQuestionsClick}>
                          {dict.profilePage.buttons.usersQuestionsLabel(profileData.user.username)}
                        </Button>
                      </div>
                    </>
                  )}
                </Segment>
              </div>
            ) : (
              <Placeholder style={{ height: '152px' }}>
                <Placeholder.Image square />
              </Placeholder>
            )}
          </Grid.Column>
        </Grid>
      </Segment>
    </>
  )
}

export default View
