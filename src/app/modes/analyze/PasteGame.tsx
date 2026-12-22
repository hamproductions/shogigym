import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, styled, Wrap } from 'styled-system/jsx'
import { input } from 'styled-system/recipes'
import { Result } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'
import { FilePicker } from '@/app/ui/FilePicker'
import { decodeKifuFile } from '@/utils/kifu'

export function PasteGame({ onImport }: { onImport: (text: string) => string | null }) {
  const { t } = useTranslation()
  const [typing, setTyping] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const read = (text: string) => setError(text.trim() ? onImport(text) : t('games.clipboardEmpty'))
  const paste = async () => {
    try {
      read(await navigator.clipboard.readText())
    } catch {
      setTyping(true)
    }
  }
  return (
    <Box layerStyle="card" mb="4" p="4">
      <styled.h2 m="0 0 {spacing.1}" fontFamily="mincho" fontWeight="heavy" fontSize="lg">
        {t('ideas.review.paste')}
      </styled.h2>
      <styled.p m="0 0 {spacing.3}" color="fg.muted" fontSize="sm" lineHeight="normal">
        {t('ideas.review.pasteHint')}
      </styled.p>
      <Wrap gap="2">
        <Button variant="primary" minH="11" onClick={paste}>
          {t('ideas.review.pasteButton')}
        </Button>
        <FilePicker accept=".kif,.kifu,.ki2,.csa,.txt,.usi,.sfen" onFile={async (file) => read(decodeKifuFile(await file.arrayBuffer()))}>
          {t('ideas.review.file')}
        </FilePicker>
      </Wrap>
      {typing && (
        <styled.textarea
          className={input()}
          mt="3"
          rows={4}
          resize="vertical"
          autoFocus
          aria-label={t('ideas.review.pasteBox')}
          placeholder={t('ideas.review.pasteBox')}
          onChange={(event) => event.target.value.trim() && read(event.target.value)}
        />
      )}
      {error && (
        <Result tone="wrong" mt="3" role="alert">
          {error}
        </Result>
      )}
      <styled.p m="{spacing.3} 0 0" color="fg.muted" fontSize="xs" lineHeight="normal" _compact={{ display: 'none' }}>
        {t('ideas.review.pasteAnywhere')}
      </styled.p>
    </Box>
  )
}
