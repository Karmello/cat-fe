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

import { COUNTRY_FLAG_SIZE } from 'utils/index'
import { UserAvatar } from 'client/components/index'
import dict from 'dictionary/index'

const View = ({ profileUser, authUser, src, countryLabel, onUserQuestionsClick }) => {
  //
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
            <UserAvatar customUserId={profileUser && profileUser._id} size="L" />
          </Grid.Column>
          <Grid.Column width={10}>
            {profileUser ? (
              <div style={{ maxWidth: '350px', margin: '0 auto' }}>
                <Segment>
                  <div style={{ display: 'flex' }}>
                    <div style={{ flex: 1 }}>
                      <Header>
                        <span style={{ textDecoration: 'underline' }}>{profileUser.username}</span>
                        {authUser._id === profileUser._id && profileUser.active && (
                          <span
                            style={{ marginLeft: '5px' }}
                            title={dict.profilePage.badge.activatedIconTitle}
                          >
                            <Icon name="check circle outline" color="green" />
                          </span>
                        )}
                      </Header>
                      <Header.Subheader>
                        <a href={'mailto:' + profileUser.email}>{profileUser.email}</a>
                      </Header.Subheader>
                      <Header.Subheader>
                        {dict.profilePage.badge.userSinceInfo(profileUser.timestamp)}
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
                  {profileUser._id !== authUser._id && (
                    <>
                      <Divider />
                      <div style={{ textAlign: 'center' }}>
                        <Button color="blue" onClick={onUserQuestionsClick}>
                          {dict.profilePage.buttons.usersQuestionsLabel(profileUser.username)}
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
        {profileUser && (
          <Statistic.Group size="tiny" widths="5" color="yellow">
            <Statistic>
              <Statistic.Value>100</Statistic.Value>
              <Statistic.Label>{dict.profilePage.stats.questions}</Statistic.Label>
            </Statistic>
          </Statistic.Group>
        )}
      </Segment>
    </>
  )
}

export default View
