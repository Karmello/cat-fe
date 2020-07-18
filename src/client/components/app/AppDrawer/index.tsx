import React from 'react'
import { useHistory, useLocation } from 'react-router-dom'

import {
  Drawer,
  List,
  Divider,
  IconButton,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@material-ui/core'

import { ChevronLeft, ChevronRight, Home, AddBox, Search, ViewList } from '@material-ui/icons'

import pageConfig from 'client/components/pages'
import { PageKey } from 'utils/index'
import useStyles from './styles'
import dict from './dictionary'

const AppDrawer = ({ theme, showAppDrawer, handleAppDrawerClose }) => {
  //
  const classes = useStyles()
  const { push } = useHistory()
  const { pathname } = useLocation()

  return (
    <Drawer
      className={classes.drawer}
      variant="persistent"
      anchor="left"
      open={showAppDrawer}
      classes={{
        paper: classes.drawerPaper,
      }}
    >
      <div className={classes.drawerHeader}>
        <IconButton onClick={handleAppDrawerClose}>
          {theme.direction === 'ltr' ? <ChevronLeft /> : <ChevronRight />}
        </IconButton>
      </div>
      <Divider />
      <List>
        <ListItem
          button
          selected={pathname === pageConfig[PageKey.HomePage].path}
          onClick={() => push(pageConfig[PageKey.HomePage].path)}
        >
          <ListItemIcon>{<Home />}</ListItemIcon>
          <ListItemText primary={dict.navigation.home} />
        </ListItem>
        <ListItem
          button
          selected={pathname === pageConfig[PageKey.CreateQuestionPage].path}
          onClick={() => push(pageConfig[PageKey.CreateQuestionPage].path)}
        >
          <ListItemIcon>{<AddBox />}</ListItemIcon>
          <ListItemText primary={dict.navigation.create} />
        </ListItem>
        <ListItem
          button
          selected={pathname === pageConfig[PageKey.BrowseQuestionsPage].path}
          onClick={() => push(pageConfig[PageKey.BrowseQuestionsPage].path)}
        >
          <ListItemIcon>{<ViewList />}</ListItemIcon>
          <ListItemText primary={dict.navigation.browse} />
        </ListItem>
        <ListItem
          button
          selected={pathname === pageConfig[PageKey.SearchQuestionsPage].path}
          onClick={() => push(pageConfig[PageKey.SearchQuestionsPage].path)}
        >
          <ListItemIcon>{<Search />}</ListItemIcon>
          <ListItemText primary={dict.navigation.search} />
        </ListItem>
      </List>
    </Drawer>
  )
}

export default AppDrawer
