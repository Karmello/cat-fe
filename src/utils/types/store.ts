export type T_Action = {
  type: string
  payload: any
}

export type T_Store = {
  environment?: {
    NODE_ENV: string
    REACT_APP_ENV: string
  }
  configuration: {
    serverSideRendered: boolean
  }
  form?: {}
}
