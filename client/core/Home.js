import React, { useState, useEffect } from 'react'
import { makeStyles } from '@material-ui/core/styles'
import Card from '@material-ui/core/Card'
import CardMedia from '@material-ui/core/CardMedia'
import CardContent from '@material-ui/core/CardContent'
import Typography from '@material-ui/core/Typography'
import unicornbikeImg from './../assets/images/unicornbike.jpg'
import Grid from '@material-ui/core/Grid'
import auth from './../auth/auth-helper'
import FindPeople from './../user/FindPeople'
import Newsfeed from './../post/Newsfeed'

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1,
    marginTop: theme.spacing(2),
  },
  card: {
    maxWidth: 600,
    margin: 'auto',
    marginTop: theme.spacing(5),
    marginBottom: theme.spacing(5)
  },
  title: {
    padding: `${theme.spacing(3)}px ${theme.spacing(2.5)}px ${theme.spacing(2)}px`,
    color: theme.palette.text.secondary
  },
  media: {
    minHeight: 400
  },
  credit: {
    padding: 10,
    textAlign: 'right',
    backgroundColor: '#ededed',
    borderBottom: '1px solid #d0d0d0',
    '& a': {
      color: '#3f4771'
    }
  }
}))

export default function Home({ history }) {
  const classes = useStyles()
  const [defaultPage, setDefaultPage] = useState(false)

  useEffect(() => {
    setDefaultPage(auth.isAuthenticated())
    const unlisten = history.listen(() => {
      setDefaultPage(auth.isAuthenticated())
    })
    return () => {
      unlisten()
    }
  }, [])

  return (
    <div className={classes.root}>
      {!defaultPage && (
        <Grid container justify="center" spacing={4}>
          <Grid item xs={12} sm={10} md={8}>
            <Card className={classes.card} style={{ marginBottom: 0 }}>
              <Typography variant="h4" className={classes.title} align="center">
                Welcome to MERN Social
              </Typography>
              <CardMedia className={classes.media} image={unicornbikeImg} title="Unicorn Bicycle" />
              <Typography variant="body2" component="p" className={classes.credit} color="textSecondary">
                Connect, Share, and Discover.
              </Typography>
              <CardContent>
                <Typography variant="body1" component="p" align="center" style={{ marginTop: '20px', fontSize: '1.2rem' }}>
                  Join our community today to start sharing your thoughts, photos, and connect with people around the world!
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={10} md={8}>
            <Newsfeed />
          </Grid>
        </Grid>
      )}
      {defaultPage && (
        <Grid container justify="center" spacing={4} style={{ marginTop: '20px' }}>
          <Grid item xs={12} sm={7} md={6}>
            <Newsfeed />
          </Grid>
          <Grid item xs={12} sm={5} md={4}>
            <FindPeople />
          </Grid>
        </Grid>
      )}
    </div>
  )
}
