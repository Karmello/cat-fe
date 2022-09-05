import { useGetTopUsers } from 'client/api'

const UsersList = () => {
  const { data } = useGetTopUsers()

  return <>{JSON.stringify(data)}</>
}

export default UsersList
