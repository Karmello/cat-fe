import { createContext, useContext, useState, ReactNode } from 'react'

type TAppContext = {
  redirectQuestionId: string
  setRedirectQuestionId: (url: string) => void
}

const AppContext = createContext<TAppContext>({} as TAppContext)

type TProps = {
  children: ReactNode
}

export const AppContextProvider = ({ children }: TProps) => {
  const [redirectQuestionId, setRedirectQuestionId] = useState<string | null>(null)

  return (
    <AppContext.Provider
      value={{
        redirectQuestionId,
        setRedirectQuestionId,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  return useContext(AppContext)
}
