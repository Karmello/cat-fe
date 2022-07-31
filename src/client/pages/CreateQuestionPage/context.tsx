import React, { ReactNode } from 'react'

import { MIN_NUM_OF_ANSWERS } from 'atw-shared/utils'

const Context = React.createContext(null)

type Props = {
  children: ReactNode
}

export const Provider = ({ children }: Props) => {
  //
  const [currentViewNum, setCurrentViewNum] = React.useState<number>(1)
  const [currentNumOfAnswers, setCurrentNumOfAnswers] =
    React.useState<number>(MIN_NUM_OF_ANSWERS)

  return (
    <Context.Provider
      value={{
        currentViewNum,
        currentNumOfAnswers,
        setCurrentViewNum,
        setCurrentNumOfAnswers,
      }}
    >
      {children}
    </Context.Provider>
  )
}

export const useContext = () => React.useContext(Context)
