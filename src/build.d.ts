declare const __RENDER_VERSION__: string
interface Window {
  __isolating?: Promise<void>
  __started?: boolean
  __afterAccount?: () => void
  __startBoard?: () => void
}
declare module 'virtual:boot-look' {
  const script: string
  export default script
}
declare class FileReaderSync {
  readAsDataURL(blob: Blob): string
}
