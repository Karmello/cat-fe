import { Env } from 'shared/utils/index'
import { T_Env } from 'utils/index'
import createStore, { getStore } from './index'

describe('createStore', () => {
  //
  it('should return proper state', () => {
    process.env.NODE_ENV = Env.Local
    const store = createStore({
      configuration: {
        serverSideRendered: false,
      },
    })
    const state = store.getState()
    expect(state.environment.NODE_ENV).toEqual(Env.Local)
    expect(state.configuration.serverSideRendered).toBeFalsy()
  })

  it('should return proper state', () => {
    const store = createStore({
      environment: {
        NODE_ENV: Env.Local,
      } as T_Env,
      configuration: {
        serverSideRendered: true,
      },
    })
    const state = store.getState()
    expect(state.environment.NODE_ENV).toEqual(Env.Local)
    expect(state.configuration.serverSideRendered).toBeTruthy()
  })

  it('should return proper state', () => {
    createStore({
      environment: {
        NODE_ENV: Env.Test,
        REACT_APP_ENV: Env.RemoteProd,
      } as T_Env,
      configuration: {
        serverSideRendered: true,
      },
    })
    const store = getStore()
    const state = store.getState()
    expect(state.environment.NODE_ENV).toEqual(Env.Test)
    expect(state.environment.REACT_APP_ENV).toEqual(Env.RemoteProd)
    expect(state.configuration.serverSideRendered).toBeTruthy()
  })
})
