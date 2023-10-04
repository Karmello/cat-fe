import { PropsWithChildren } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

export const WithQueryClientProvider = ({ children }: PropsWithChildren) => {
  const queryClient = new QueryClient()
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}

export const WithFormProvider = ({ children }: PropsWithChildren) => {
  const form = useForm()
  return <FormProvider {...form}>{children}</FormProvider>
}
