import React from 'react'

import { Typography, Avatar } from '@material-ui/core'
import { CheckCircleOutlineRounded } from '@material-ui/icons'
import { makeStyles, createStyles, Theme } from '@material-ui/core/styles'

import { TQuestionModel, BLACK } from 'utils/index'
import { Layout, QuestionField, ColumnChart } from './../../components/index'
import dict from '../../dictionary'

type TProps = {
  inputData: TQuestionModel
  closeAppModal: () => void
}

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    small: {
      width: theme.spacing(3),
      height: theme.spacing(3),
    },
  })
)

const QuestionStatsView = ({ inputData, closeAppModal }: TProps) => {
  //
  const classes = useStyles()

  return (
    <Layout
      title={dict.header.title.answered}
      subheader={dict.header.subheader.existing(inputData.no)}
      closeAppModal={closeAppModal}
    >
      <div>
        <QuestionField text={inputData.text} />
        <div>
          {inputData.answers.map((item, i) => (
            <div key={i} style={{ display: 'flex' }}>
              <Avatar className={classes.small}>
                <Typography
                  variant="caption"
                  style={{ color: BLACK, marginTop: '1px', textAlign: 'center' }}
                >
                  <b>{i + 1}</b>
                </Typography>
              </Avatar>
              <Typography style={{ marginLeft: '10px' }} paragraph>
                <i>{item.text}</i>
                {item.votes.includes('123412341234123412341234') && (
                  <span
                    style={{
                      display: 'inline-flex',
                      verticalAlign: 'top',
                      width: '26px',
                      marginLeft: '5px',
                    }}
                  >
                    <CheckCircleOutlineRounded />
                  </span>
                )}
              </Typography>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: '450px' }}>
            <ColumnChart inputData={inputData} />
          </div>
        </div>
      </div>
      <div>
        <div></div>
      </div>
    </Layout>
  )
}

export default QuestionStatsView
