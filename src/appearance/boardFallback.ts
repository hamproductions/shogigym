import { hasReadyPieces } from './defaultLook'
import type { Environment, Settings } from './settings'

type Kind = 'solid' | 'flat' | 'plain'

const kindOf = (environment: Environment): Kind =>
  environment === 'flat' ? 'flat' : environment === 'diagram' || environment === 'broadcast' ? 'plain' : 'solid'

const failed = new Set<Kind>()

export const solidBoardFailed = () => failed.has('solid')

export const noBoardLeft = () => failed.size === 3

export const noteBoardFailure = (environment: Environment) => failed.add(kindOf(environment))

export function shownEnvironment(settings: Settings): Environment {
  const works = (environment: Environment) => !failed.has(kindOf(environment))
  const others: Environment[] = hasReadyPieces(settings) ? ['flat', 'diagram'] : ['diagram', 'flat']
  return [settings.environment, ...others].find(works) ?? settings.environment
}
