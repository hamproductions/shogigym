export const TABLE_FLIP_EVENT = 'shogigym:tableflip'

export const SNAPSHOT_EVENT = 'shogigym:snapshot'

/** The camera goes back to the chosen view. */
export const LOOK_HOME_EVENT = 'shogigym:look-home'

export const VIEWER_EVENT = 'shogigym:viewer'

export const APP_SETTLED = 'shogigym:settled'

export const SNAPSHOT_NAME = 'shogi-gym'

export const PIECE_ROUND_EVENT = 'shogigym:piece-round'

export const MATE_ROUND_EVENT = 'shogigym:mate-round'

export const CHART_ROUND_EVENT = 'shogigym:chart-round'

export const INSTALL_EVENT = 'shogigym:install'

export const lookHome = () => window.dispatchEvent(new Event(LOOK_HOME_EVENT))

export const flipTable = () => window.dispatchEvent(new Event(TABLE_FLIP_EVENT))

export const saveBoardImage = (name: string) => window.dispatchEvent(new CustomEvent(SNAPSHOT_EVENT, { detail: name }))

export const openPieceViewer = () => window.dispatchEvent(new Event(VIEWER_EVENT))

export const startPieceRound = () => window.dispatchEvent(new Event(PIECE_ROUND_EVENT))

export const startMateRound = () => window.dispatchEvent(new Event(MATE_ROUND_EVENT))

export const startChartRound = (plan: string) => window.dispatchEvent(new CustomEvent(CHART_ROUND_EVENT, { detail: plan }))
