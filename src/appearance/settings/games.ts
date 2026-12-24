import i18n from '@/utils/i18n'
import type { AiStrength, Settings, SparCoach, TimeControl } from './types'

export type SparGame = Pick<Settings, 'opponent' | 'timeControl' | 'aiStrategy'> & { coach: SparCoach }

export const defaultSparCoach = (timeControl: TimeControl): SparCoach => (timeControl === 'none' ? 'live' : 'after')

export const sparGameOf = ({ opponent, timeControl, aiStrategy, sparCoach }: Settings): SparGame => ({
  opponent,
  timeControl,
  aiStrategy,
  coach: sparCoach ?? defaultSparCoach(timeControl),
})

export const STRENGTH: Record<AiStrength, { label: string; movetime: number; pickFrom: number; maxLoss: number; bookPlies: number }> = {
  first: {
    get label() {
      return i18n.t('opponents.levelFirst')
    },
    movetime: 60,
    pickFrom: 4,
    maxLoss: 0.2,
    bookPlies: 6,
  },
  novice: {
    get label() {
      return i18n.t('opponents.levelNovice')
    },
    movetime: 80,
    pickFrom: 4,
    maxLoss: 0.2,
    bookPlies: 10,
  },
  learner: {
    get label() {
      return i18n.t('opponents.levelLearner')
    },
    movetime: 80,
    pickFrom: 4,
    maxLoss: 0.2,
    bookPlies: 16,
  },
  beginner: {
    get label() {
      return i18n.t('opponents.levelBeginner')
    },
    movetime: 120,
    pickFrom: 4,
    maxLoss: 0.28,
    bookPlies: 48,
  },
  club: {
    get label() {
      return i18n.t('options.clubPlayer')
    },
    movetime: 200,
    pickFrom: 4,
    maxLoss: 0.17,
    bookPlies: 48,
  },
  strong: {
    get label() {
      return i18n.t('options.strong')
    },
    movetime: 1200,
    pickFrom: 1,
    maxLoss: 0,
    bookPlies: 48,
  },
  max: {
    get label() {
      return i18n.t('options.fullStrength')
    },
    movetime: 3000,
    pickFrom: 1,
    maxLoss: 0,
    bookPlies: 48,
  },
}

export const TIME_CONTROLS: Record<TimeControl, { label: string; hint: string; main: number; byoyomi: number; increment: number }> = {
  none: {
    get hint() {
      return i18n.t('options.noClock')
    },
    get label() {
      return i18n.t('options.none')
    },
    main: 0,
    byoyomi: 0,
    increment: 0,
  },
  '10s': {
    get hint() {
      return i18n.t('options.everyMoveWithin10Seconds')
    },
    get label() {
      return i18n.t('options.10S')
    },
    main: 0,
    byoyomi: 10,
    increment: 0,
  },
  '3m': {
    get hint() {
      return i18n.t('options.3MinutesEachThenYou')
    },
    get label() {
      return i18n.t('options.3Min')
    },
    main: 180,
    byoyomi: 0,
    increment: 0,
  },
  '10m': {
    get hint() {
      return i18n.t('options.10MinutesEachThenYou')
    },
    get label() {
      return i18n.t('options.10Min')
    },
    main: 600,
    byoyomi: 0,
    increment: 0,
  },
  '10m30s': {
    get hint() {
      return i18n.t('options.10MinutesThen30Seconds')
    },
    get label() {
      return i18n.t('options.10Min30S')
    },
    main: 600,
    byoyomi: 30,
    increment: 0,
  },
  '30m60s': {
    get hint() {
      return i18n.t('options.30MinutesThen60Seconds')
    },
    get label() {
      return i18n.t('options.30Min60S')
    },
    main: 1800,
    byoyomi: 60,
    increment: 0,
  },
  '5m5s': {
    get hint() {
      return i18n.t('options.5MinutesPlus5Seconds')
    },
    get label() {
      return i18n.t('options.5Min5S')
    },
    main: 300,
    byoyomi: 0,
    increment: 5,
  },
}
