import React from 'react'
import { useHistory } from 'react-router-dom'
import { AccountCircle } from '@material-ui/icons'

import { IconButton, Menu, MenuItem } from '@material-ui/core'

import pageConfig from 'client/components/pages'
import { PageKey } from 'utils/index'
import dict from './../dictionary'

const UserMenu = ({ userData, loggedIn, onLogoutClick }) => {
  //
  const { push } = useHistory()
  const [anchorEl, setAnchorEl] = React.useState(null)

  const handleClick = event => setAnchorEl(event.currentTarget)
  const handleClose = () => setAnchorEl(null)

  return (
    <>
      <IconButton onClick={handleClick} color="secondary">
        <AccountCircle />
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        keepMounted
        disableScrollLock
      >
        {loggedIn && (
          <div>
            <MenuItem
              onClick={() => {
                handleClose()
                push(`${pageConfig[PageKey.ProfilePage].path}?_id=${userData._id}`)
              }}
            >
              {dict.userMenu.profile}
            </MenuItem>
            <MenuItem
              onClick={() => {
                handleClose()
                push(pageConfig[PageKey.SettingsPage].path)
              }}
            >
              {dict.userMenu.settings}
            </MenuItem>
            <MenuItem
              onClick={() => {
                handleClose()
                onLogoutClick()
              }}
            >
              {dict.userMenu.logout}
            </MenuItem>
          </div>
        )}
        {!loggedIn && (
          <div>
            <MenuItem
              onClick={() => {
                handleClose()
                push(pageConfig[PageKey.AuthPage].path)
              }}
            >
              {dict.userMenu.login}
            </MenuItem>
          </div>
        )}
      </Menu>
    </>
  )
}

export default UserMenu
