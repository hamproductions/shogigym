export const CAMP_GROUND = -0.24

export const campFacing = (x: number, z: number) => (Math.abs(x) > Math.abs(z) ? (x > 0 ? Math.PI / 2 : -Math.PI / 2) : z > 0 ? 0 : Math.PI)
