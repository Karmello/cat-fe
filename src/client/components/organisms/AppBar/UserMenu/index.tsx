import React from 'react'
import { useHistory } from 'react-router-dom'
import { AccountCircle } from '@material-ui/icons'

import { IconButton, Menu, MenuItem } from '@material-ui/core'

import pageConfig from 'client/components/pages'
import { PageKey } from 'utils/index'
import dict from './../dictionary'

const UserMenu = ({ onLogoutClick }) => {
  //
  const { push } = useHistory()
  const [anchorEl, setAnchorEl] = React.useState(null)

  const handleClick = event => setAnchorEl(event.currentTarget)
  const handleClose = () => setAnchorEl(null)

  const onClicks = [() => push(pageConfig[PageKey.ProfilePage].path), () => onLogoutClick()]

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
        {dict.userMenu.labels.map((label, i) => (
          <MenuItem
            key={i}
            onClick={() => {
              handleClose()
              if (onClicks[i]) onClicks[i]()
            }}
          >
            {label}
          </MenuItem>
        ))}
      </Menu>
    </>
  )
}

export default UserMenu
