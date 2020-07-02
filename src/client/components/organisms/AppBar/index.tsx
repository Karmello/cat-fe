import React from 'react'
import clsx from 'clsx'
import { Menu as MenuIcon, Search } from '@material-ui/icons'

import {
  AppBar as MaterialAppBar,
  Toolbar,
  IconButton,
  Typography,
  InputBase,
} from '@material-ui/core'

import { APP_NAME } from 'utils/index'
import dict from './dictionary'
import useStyles from './styles'
import UserMenu from './UserMenu'

const AppBar = ({ userData, loggedIn, showAppDrawer, handleAppDrawerOpen, handleLogout }) => {
  //
  const classes = useStyles()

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
        <UserMenu userData={userData} loggedIn={loggedIn} onLogoutClick={handleLogout} />
      </Toolbar>
    </MaterialAppBar>
  )
}

export default AppBar
