import React from 'react'
import AppBar from '@material-ui/core/AppBar'
import Toolbar from '@material-ui/core/Toolbar'
import Typography from '@material-ui/core/Typography'
import IconButton from '@material-ui/core/IconButton'
import HomeIcon from '@material-ui/icons/Home'
import Button from '@material-ui/core/Button'
import auth from './../auth/auth-helper'
import { Link, withRouter } from 'react-router-dom'

const isActive = (history, path) => {
  if (history.location.pathname == path)
    return { color: '#ffa726', fontWeight: 'bold' }
  else
    return { color: '#ffffff' }
}
const Menu = withRouter(({ history }) => {
  const [authenticated, setAuthenticated] = React.useState(false);

  React.useEffect(() => {
    setAuthenticated(auth.isAuthenticated());
  }, []);

  // Update authenticated state on route change if needed
  React.useEffect(() => {
    const unlisten = history.listen(() => {
      setAuthenticated(auth.isAuthenticated());
    });
    return () => unlisten();
  }, [history]);

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" color="inherit">
          MERN Social
        </Typography>
        <Link to="/">
          <IconButton aria-label="Home" style={isActive(history, "/")}>
            <HomeIcon />
          </IconButton>
        </Link>
        {
          !authenticated && (<span>
            <Link to="/signup">
              <Button style={isActive(history, "/signup")}>Sign up
              </Button>
            </Link>
            <Link to="/signin">
              <Button style={isActive(history, "/signin")}>Sign In
              </Button>
            </Link>
          </span>)
        }
        {
          authenticated && (<span>
            <Link to={"/user/" + authenticated.user._id}>
              <Button style={isActive(history, "/user/" + authenticated.user._id)}>My Profile</Button>
            </Link>
            <Button color="inherit" onClick={() => {
              auth.clearJWT(() => history.push('/'))
            }}>Sign out</Button>
          </span>)
        }
      </Toolbar>
    </AppBar>
  )
})

export default Menu
