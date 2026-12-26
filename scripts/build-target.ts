export const personal = process.env.VITE_PERSONAL === '1'
export const basePath = personal ? '/apps/shogigym/' : (process.env.BASE_PATH ?? '/')
