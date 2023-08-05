import { io, Socket } from 'socket.io-client'
import { QueryClient } from '@tanstack/react-query'

import { ApiUrlPath, IQuestion, SocketEvent } from 'atw-shared/utils'
import { removeLocalAuthUser } from 'client/services'

let userSocket: Socket
let questionSocket: Socket

export const initUserSocket = async (userId: string) => {
  userSocket = io(window.location.origin, {
    path: process.env.API_PATH + '/socket.io/users',
  })

  userSocket.on('connect', () => {
    userSocket.emit('room', 'user:' + userId)
  })

  userSocket.on(SocketEvent.AppReload, () => {
    window.location.reload()
  })

  userSocket.on(SocketEvent.Logout, () => {
    removeLocalAuthUser()
    window.location.reload()
  })
}

export const initQuestionSocket = async (
  questionId: string,
  queryClient: QueryClient
) => {
  questionSocket = io(window.location.origin, {
    path: process.env.API_PATH + '/socket.io/questions',
  })

  questionSocket.on('connect', () => {
    questionSocket.emit('room', 'question:' + questionId)
  })

  questionSocket.on('answer', ({ selectedIndexes }: { selectedIndexes: number[] }) => {
    queryClient.setQueryData(
      [ApiUrlPath.Question, questionId],
      (currentData: { count: number; data: IQuestion[] }) => {
        const question = currentData.data[0]
        const answersCount = (question.meta.voting.answersCount += selectedIndexes.length)
        const all = { ...question.meta.voting.all }
        selectedIndexes.forEach((i: number) => {
          all[i] += 1
        })
        const updatedData = {
          ...currentData,
          data: [
            {
              ...currentData.data[0],
              meta: {
                ...currentData.data[0].meta,
                voting: {
                  ...currentData.data[0].meta.voting,
                  all,
                  answersCount,
                },
              },
            },
          ],
        }
        return updatedData
      }
    )
  })

  questionSocket.on('reanswer', ({ selectedIndexes }: { selectedIndexes: number[] }) => {
    queryClient.setQueryData(
      [ApiUrlPath.Question, questionId],
      (currentData: { count: number; data: IQuestion[] }) => {
        const question = currentData.data[0]
        let answersCount = question.meta.voting.answersCount
        const all = { ...question.meta.voting.all }
        question.answers.forEach((answer: string, i: number) => {
          if (
            question.meta.voting.requestor.includes(i) &&
            !selectedIndexes.includes(i)
          ) {
            all[i] -= 1
            answersCount -= 1
          } else if (
            !question.meta.voting.requestor.includes(i) &&
            selectedIndexes.includes(i)
          ) {
            all[i] += 1
            answersCount += 1
          }
        })
        const updatedData = {
          ...currentData,
          data: [
            {
              ...currentData.data[0],
              meta: {
                ...currentData.data[0].meta,
                voting: {
                  ...currentData.data[0].meta.voting,
                  all,
                  answersCount,
                },
              },
            },
          ],
        }
        return updatedData
      }
    )
  })
}

export const killUserSocket = () => {
  userSocket?.disconnect()
  userSocket = null
}

export const killQuestionSocket = () => {
  questionSocket?.disconnect()
  questionSocket = null
}
