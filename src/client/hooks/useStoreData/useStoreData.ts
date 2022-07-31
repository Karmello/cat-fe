import { useSelector } from 'react-redux'

import { State } from 'client/utils'

const useStoreData = () => useSelector((state: State) => state)

export default useStoreData
