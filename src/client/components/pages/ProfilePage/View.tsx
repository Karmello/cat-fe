import React from 'react'
import { Header, Segment, Icon, Grid, Placeholder, Button, Divider } from 'semantic-ui-react'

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
                  <Header>
                    {profileUser.username}
                    {authUser._id === profileUser._id && profileUser.active && (
                      <span style={{ marginLeft: '5px' }}>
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
                  <img
                    src={src}
                    title={countryLabel}
                    alt={countryLabel}
                    width={COUNTRY_FLAG_SIZE}
                    height={COUNTRY_FLAG_SIZE}
                  />
                </Segment>
                {profileUser._id !== authUser._id && (
                  <Button color="blue" floated="right" onClick={onUserQuestionsClick}>
                    {dict.profilePage.buttons.usersQuestionsLabel(profileUser.username)}
                  </Button>
                )}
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
