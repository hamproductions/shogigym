import type { TFunction } from 'i18next'
import { isMixed, placeOf } from './firstMates'
import { movingPiece } from './firstPiece'
import { hintStep, ownMovesLeft } from './hints'
import type { TsumeState } from './state'

type Place = { sfen: string; atEnd: boolean; exits?: 'exits' | 'stuck'; today?: number }

export function goalText(state: TsumeState, t: TFunction) {
  const { problem } = state
  if (problem.group) return t('mates.goal.group', { goal: t(`mates.goal.${problem.group}`), ...placeOf(problem.id) })
  return problem.mate === 1 ? t('mates.goal.one') : t('mates.goal.more', { own: ownMovesLeft(state) })
}

function solvedText({ seen, helped, missed, earned, lastDue }: TsumeState, t: TFunction) {
  if (earned) return t(isMixed(earned) ? 'mates.solved.mixed' : 'mates.solved.group')
  return t(`mates.solved.${seen ? 'seen' : helped ? 'helped' : missed ? 'second' : lastDue ? 'lastDue' : 'clean'}`)
}

function hintText(state: TsumeState, { sfen, exits }: Place, t: TFunction) {
  const { hintUsi } = state
  if (exits) return t(`mates.hint.${exits}`)
  if (hintUsi === undefined) return t('tsume.checkingYourMove')
  if (!hintUsi) return t('mates.hint.none')
  return t(hintStep(state) === 'arrow' ? 'mates.hint.arrow' : 'mates.hint.piece', { piece: movingPiece(sfen, hintUsi, t) })
}

export function messageOf(state: TsumeState, place: Place, t: TFunction): string {
  if (state.status === 'checking') return t('tsume.checkingYourMove')
  if (place.today !== undefined && place.atEnd) return place.today ? t('mates.round.done', { count: place.today }) : t('mates.round.seen')
  if (state.status === 'solved') return solvedText(state, t)
  if (state.status === 'shown') return t(place.atEnd ? 'mates.solved.clean' : 'mates.watch')
  if (state.status === 'wrong') return t(`mates.miss.${state.miss}`)
  if (state.hint) return hintText(state, place, t)
  if (state.good) {
    const left = ownMovesLeft(state)
    return t(left > 1 ? 'mates.goOn.more' : 'mates.goOn.last', { left })
  }
  return `${state.returning ? t('mates.returning') : ''}${goalText(state, t)}`
}
