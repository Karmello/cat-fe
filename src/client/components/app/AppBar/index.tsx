import React from 'react'
import { useHistory } from 'react-router-dom'
import clsx from 'clsx'
import { Menu as MenuIcon, Search, AccountCircle } from '@material-ui/icons'

import {
  AppBar as MaterialAppBar,
  Toolbar,
  IconButton,
  Typography,
  InputBase,
  Menu,
  MenuItem,
} from '@material-ui/core'

import pageConfig from 'client/pages'
import { APP_NAME, PageKey } from 'utils/index'
import dict from './dictionary'
import useStyles from './styles'

const AppBar = ({ showAppDrawer, handleAppDrawerOpen }) => {
  //
  const { push } = useHistory()
  const classes = useStyles()
  const [anchorEl, setAnchorEl] = React.useState(null)

  const handleClick = event => setAnchorEl(event.currentTarget)
  const handleClose = () => setAnchorEl(null)

  return (
    <MaterialAppBar
      position="fixed"
      className={clsx(classes.appBar, {
        [classes.appBarShift]: showAppDrawer,
      })}
    >
      <Toolbar>
        <IconButton
          edge="start"
          className={classes.menuButton}
          color="inherit"
          aria-label="open drawer"
          onClick={handleAppDrawerOpen}
        >
          <MenuIcon />
        </IconButton>
        <Typography className={classes.title} variant="h6" noWrap>
          {APP_NAME}
        </Typography>
        <div className={classes.searchContainer}>
          <div className={classes.search}>
            <div className={classes.searchIcon}>
              <Search />
            </div>
            <InputBase
              placeholder={dict.search.placeholder}
              classes={{
                root: classes.inputRoot,
                input: classes.inputInput,
              }}
              inputProps={{ 'aria-label': 'search' }}
            />
          </div>
        </div>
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
                push(pageConfig[PageKey.ProfilePage].path)
              }}
            >
              {label}
            </MenuItem>
          ))}
        </Menu>
      </Toolbar>
    </MaterialAppBar>
  )
}

export default AppBar
