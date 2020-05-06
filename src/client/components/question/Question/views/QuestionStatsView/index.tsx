import React, { useEffect } from 'react'

import { Typography, Avatar, Grid } from '@material-ui/core'
import { makeStyles, createStyles, Theme } from '@material-ui/core/styles'

import { IQuestion } from 'shared/utils/index'
import { BLACK, LIGHT_GRAY, CYAN } from 'utils/index'
import { CardLayout, QuestionAvatar } from 'client/components/index'
import { QuestionField, ColumnChart } from './../../components/index'
import dict from '../../dictionary'

type TProps = {
  inputData: IQuestion
  closeAppModal: () => void
  hideAppLoader: () => void
}

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    small: {
      width: theme.spacing(3),
      height: theme.spacing(3),
    },
  })
)

const QuestionStatsView = ({ inputData, closeAppModal, hideAppLoader }: TProps) => {
  //
  const classes = useStyles()

  useEffect(() => {
    hideAppLoader()
  }, [hideAppLoader])

  return (
    <CardLayout
      AvatarComponent={<QuestionAvatar />}
      title={dict.header.title.answered}
      subheader={dict.header.subheader.existing(inputData)}
      closeAppModal={closeAppModal}
      stretch
    >
      <div>
        <QuestionField text={inputData.text} />
        <Grid container direction="row" justify="center" alignItems="stretch" spacing={5}>
          <Grid item style={{ flex: 1 }}>
            <div>
              {inputData.answers.map((item, i) => (
                <div key={i} style={{ display: 'flex' }}>
                  <Avatar
                    className={classes.small}
                    style={{
                      backgroundColor: item.votesInfo.didVote ? CYAN : LIGHT_GRAY,
                    }}
                  >
                    <Typography
                      variant="caption"
                      style={{ color: BLACK, marginTop: '1px', textAlign: 'center' }}
                    >
                      <b>A{i + 1}</b>
                    </Typography>
                  </Avatar>
                  <Typography style={{ marginLeft: '10px' }} paragraph>
                    <i>{item.text}</i>
                  </Typography>
                </div>
              ))}
            </div>
          </Grid>
          <Grid item>
            <div style={{ width: '450px' }}>
              <ColumnChart inputData={inputData} />
            </div>
          </Grid>
        </Grid>
      </div>
      <div>
        <div></div>
      </div>
    </CardLayout>
  )
}

export default QuestionStatsView
