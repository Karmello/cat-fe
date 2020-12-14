import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useHistory } from 'react-router-dom'
import qs from 'qs'
import { Header, Segment, Icon, Grid, Placeholder } from 'semantic-ui-react'
import { act } from 'react-dom/test-utils'

import { IUser, COUNTRIES, Env } from 'shared/utils/index'
import { COUNTRY_FLAG_SIZE, TStore } from 'utils/index'
import { readUser } from 'client/http/index'
import { toggleLoading } from 'client/store/actions'
import { UserAvatar } from 'client/components/index'
import dict from 'client/components/dictionary'

const ProfilePage = ({ authUser }) => {
  //
  const dispatch = useDispatch()
  const history = useHistory()
  const [visibleUser, setVisibleUser] = useState<IUser>(null)

  let src
  let countryLabel

  useEffect(() => {
    const checkQueryParam = location => {
      const { _id } = qs.parse(location.search.substring(1))
      if (visibleUser && visibleUser._id === _id) return
      setVisibleUser(null)
      if (_id) {
        readUser(_id as string)
          .then(res => {
            dispatch(toggleLoading(false))
            act(() => setVisibleUser(res.data))
          })
          .catch(err => {
            if (process.env.NODE_ENV !== Env.Test) console.error(err)
          })
      }
    }
    const unsubscribe = history.listen(location => checkQueryParam(location))
    if (!visibleUser) checkQueryParam(history.location)
    return () => unsubscribe()
  }, [dispatch, history, visibleUser])

  if (visibleUser) {
    src = `https://www.countryflags.io/${visibleUser.country.toLowerCase()}/shiny/${COUNTRY_FLAG_SIZE}.png`
    countryLabel = COUNTRIES.find(item => item.value === visibleUser.country).label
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
                  <Icon name="check circle" color="green" />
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
              <UserAvatar
                customUserId={visibleUser && visibleUser._id}
                sex={visibleUser && visibleUser.sex}
                size="L"
              />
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
                    {dict.get.userSinceInfo(visibleUser.timestamp)}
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
                <img
                  src={src}
                  title={countryLabel}
                  alt={countryLabel}
                  width={COUNTRY_FLAG_SIZE}
                  height={COUNTRY_FLAG_SIZE}
                />
              )}
            </Grid.Column>
          </Grid.Row>
        </Grid>
      </Segment>
    </>
  )
}

export default connect((store: TStore) => ({
  authUser: store.remoteData.user,
}))(ProfilePage)
