export type {
  PieceStyle,
  PieceGuide,
  MoveHelp,
  PieceColor,
  PieceFont,
  PieceFinish,
  PieceMaterial,
  PieceGrain,
  Environment,
  BoardStyle,
  TimeControl,
  AiStrength,
  SparCoach,
  Lang,
  EngineKind,
  Settings,
  PieceAppearance,
} from './settings/types'
export { SERVER_SETTINGS } from './settings/defaults'
export {
  setSettings,
  boardFailed,
  hideMoveLines,
  getSettings,
  chosenSettings,
  sideEngine,
  coordinatesVisible,
  subscribeSettings,
  useSettings,
  useChosenSettings,
} from './settings/store'
export { defaultSparCoach, sparGameOf, STRENGTH, TIME_CONTROLS, type SparGame } from './settings/games'
export { audioContext, loadSounds, trackAudio, playSound } from './settings/sounds'
export { showRoom } from './settings/roomSound'
export {
  PIECE_FONTS,
  boardFontLoaded,
  isFamilyKnown,
  loadBoardFont,
  loadPieceFont,
  PIECE_MATERIALS,
  PIECE_COLORS,
  pieceTone,
  pieceStain,
  swatchTone,
  PIECE_GRAINS,
  pieceFinishOptions,
  selectedPieceFinish,
  PIECE_FINISHES,
} from './settings/pieces'
