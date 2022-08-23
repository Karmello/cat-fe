import React, { useState, ReactNode } from 'react'

type Data = {
  activePage: number
  setActivePage: (pageNo: number) => void
  isLoading: boolean
  setLoading: (isLoading: boolean) => void
}

const Context = React.createContext<Data>(null)

type Props = {
  children: ReactNode
}

export const Provider = ({ children }: Props) => {
  const [activePage, setActivePage] = useState<number>(1)
  const [isLoading, setLoading] = useState<boolean>(false)

  return (
    <Context.Provider
      value={{
        activePage,
        setActivePage,
        isLoading,
        setLoading,
      }}
    >
      {children}
    </Context.Provider>
  )
}

export const useContext = () => React.useContext(Context)
