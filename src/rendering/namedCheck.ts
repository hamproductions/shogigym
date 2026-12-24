let named = ''

export const nameCheck = (sfen: string) => {
  named = sfen
}

export const isNamed = (sfen?: string) => !!sfen && named === sfen
