export const BOOT_ID = 'boot-look'
export const BOOT_KEY = 'joseki-practice:boot:v1'

export type BootRecord = { screen: string; path: string; start: boolean; box: [left: number, top: number, width: number, height: number] }

export const screenKey = () => `${window.innerWidth}x${window.innerHeight}`
