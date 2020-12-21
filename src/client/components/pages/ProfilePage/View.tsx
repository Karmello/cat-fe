import React from 'react'

import {
  Header,
  Segment,
  Icon,
  Grid,
  Placeholder,
  Button,
  Divider,
  Message,
} from 'semantic-ui-react'

import { COUNTRY_FLAG_SIZE } from 'utils/index'
import { UserAvatar } from 'client/components/index'
import dict from 'dictionary/index'

const View = ({
  visibleUser,
  authUser,
  displayNoUser,
  src,
  countryLabel,
  onUserQuestionsClick,
}) => {
  //
  if (displayNoUser) {
    return (
      <Message
        error
        icon="user"
        header={dict.profilePage.noUserInfo.header}
        content={dict.profilePage.noUserInfo.description}
      />
    )
  }

  return (
    <>
      <Header
        as="h3"
        attached="top"
        icon={<Icon name="user" color="blue" />}
        content={
          visibleUser ? (
            <>
              {visibleUser.username}
              {visibleUser._id === authUser._id && visibleUser.active && (
                <span style={{ marginLeft: '5px' }}>
                  <Icon name="check circle outline" color="green" />
                </span>
              )}
            </>
          ) : (
            ' '
          )
        }
      />
      <Segment attached padded="very">
        <Grid divided stackable>
          <Grid.Row columns={2} verticalAlign="top">
            <Grid.Column>
              <UserAvatar customUserId={visibleUser && visibleUser._id} size="L" />
            </Grid.Column>
            <Grid.Column>
              {!visibleUser ? (
                <Placeholder>
                  <Placeholder.Header>
                    <Placeholder.Line />
                    <Placeholder.Line />
                  </Placeholder.Header>
                </Placeholder>
              ) : (
                <Header>
                  <Header.Subheader>
                    <a href={'mailto:' + visibleUser.email}>{visibleUser.email}</a>
                  </Header.Subheader>
                  <Header.Subheader>
                    {dict.profilePage.badge.userSinceInfo(visibleUser.timestamp)}
                  </Header.Subheader>
                </Header>
              )}
              {!src ? (
                <Placeholder
                  style={{
                    position: 'relative',
                    top: '-6px',
                    width: COUNTRY_FLAG_SIZE,
                    height: COUNTRY_FLAG_SIZE - 14,
                  }}
                >
                  <Placeholder.Image />
                </Placeholder>
              ) : (
                <>
                  <img
                    src={src}
                    title={countryLabel}
                    alt={countryLabel}
                    width={COUNTRY_FLAG_SIZE}
                    height={COUNTRY_FLAG_SIZE}
                  />
                  <Divider />
                  {visibleUser._id !== authUser._id && (
                    <Button color="blue" floated="right" onClick={onUserQuestionsClick}>
                      {dict.profilePage.buttons.usersQuestionsLabel(visibleUser.username)}
                    </Button>
                  )}
                </>
              )}
            </Grid.Column>
          </Grid.Row>
        </Grid>
      </Segment>
    </>
  )
}

export default View
