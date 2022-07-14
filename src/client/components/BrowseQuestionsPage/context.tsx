import React, { useState, ReactNode } from 'react'

const Context = React.createContext(null)

type TProps = {
  children: ReactNode
}

export const Provider = ({ children }: TProps) => {
  //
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
