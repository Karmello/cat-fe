import React, { ReactNode } from 'react'

import { MIN_NUM_OF_ANSWERS } from 'shared/utils/index'

const Context = React.createContext(null)

type TProps = {
  children: ReactNode
}

export const Provider = ({ children }: TProps) => {
  //
  const [currentViewNum, setCurrentViewNum] = React.useState<number>(1)
  const [currentNumOfAnswers, setCurrentNumOfAnswers] = React.useState<number>(MIN_NUM_OF_ANSWERS)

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
