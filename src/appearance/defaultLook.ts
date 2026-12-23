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
