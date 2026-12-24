export const DEFAULT_LOOK = {
  pieceStyle: 'two',
  pieceGuide: 'none',
  pieceFont: 'mincho',
  pieceSet: 'letters',
  pieceFinish: 'moriage',
  pieceMaterial: 'satsuma',
  pieceColor: 'natural',
  pieceGrain: 'masame',
  boardStyle: 'kaya',
} as const

export const isDefaultLook = (settings: Partial<Record<keyof typeof DEFAULT_LOOK, string>> & { coordinateMode?: string }) =>
  settings.coordinateMode !== 'hide' && Object.entries(DEFAULT_LOOK).every(([part, value]) => (settings[part as keyof typeof DEFAULT_LOOK] ?? value) === value)

type Saved = Parameters<typeof isDefaultLook>[0]

export const showsLines = (settings: Saved) => settings.pieceGuide === 'lines'

/** The default pieces, with or without the lines that show how they move: both sets of pictures are made in advance. */
export const hasReadyPieces = (settings: Saved) => isDefaultLook(showsLines(settings) ? { ...settings, pieceGuide: DEFAULT_LOOK.pieceGuide } : settings)
