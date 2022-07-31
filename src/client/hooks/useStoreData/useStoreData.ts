import { useSelector } from 'react-redux'

import { TStore } from 'utils/index'

const useStoreData = () => useSelector((state: TStore) => state)

export default useStoreData
