import React from 'react'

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

const AppBar = () => {
  const classes = useStyles()

  return (
    <div className={classes.root}>
      <MaterialAppBar position="static">
        <Toolbar>
          <IconButton
            edge="start"
            className={classes.menuButton}
            color="inherit"
            aria-label="open drawer"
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
    </div>
  )
}

export default AppBar
