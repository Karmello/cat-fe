import React from 'react'
import clsx from 'clsx'

import {
  AppBar as MaterialAppBar,
  Toolbar,
  IconButton,
  Typography,
  InputBase,
} from '@material-ui/core'

import MenuIcon from '@material-ui/icons/Menu'
import SearchIcon from '@material-ui/icons/Search'

import { APP_NAME } from 'utils/index'
import useStyles from './styles'

const AppBar = ({ showAppDrawer, handleAppDrawerOpen }) => {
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
        <div className={classes.search}>
          <div className={classes.searchIcon}>
            <SearchIcon />
          </div>
          <InputBase
            placeholder="Search…"
            classes={{
              root: classes.inputRoot,
              input: classes.inputInput,
            }}
            inputProps={{ 'aria-label': 'search' }}
          />
        </div>
      </Toolbar>
    </MaterialAppBar>
  )
}

export default AppBar
