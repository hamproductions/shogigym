import { useTranslation } from 'react-i18next'
import { Button } from '@/app/ui/Button'
import { Select } from '@/app/ui/Select'
import { Row } from './camera.styles'
import { PHONE_SOURCE } from './phone'
import type { Place } from './place'
import type { useCamera } from './useCamera'

type CameraControlsProps = { camera: ReturnType<typeof useCamera>; place: Place; onPlace: (place: Place) => void; onUndo: () => void }

export function CameraControls({ camera, place, onPlace, onUndo }: CameraControlsProps) {
  const { t } = useTranslation()
  const { status, devices, deviceId, selectDevice } = camera
  const failed = status.kind === 'error'
  const sources = [
    ...devices.map((device, i) => ({ value: device.deviceId, label: device.label || t('camera.deviceN', { n: i + 1 }) })),
    { value: PHONE_SOURCE, label: t('camera.phone') },
  ]
  return (
    <Row>
      {failed && (
        <Button variant="primary" minH="11" flex="1" onClick={() => selectDevice(PHONE_SOURCE)}>
          {t('menus.camera.phone')}
        </Button>
      )}
      {devices.length > 0 && <Select label={t('camera.device')} value={deviceId} onChange={selectDevice} options={sources} />}
      {import.meta.env.DEV && (
        <Button size="sm" on={!!place.debug} onClick={() => onPlace({ ...place, debug: !place.debug })}>
          {t('camera.debug')}
        </Button>
      )}
      {!failed && (
        <>
          <Button size="sm" on={!place.mute} onClick={() => onPlace({ ...place, mute: !place.mute })}>
            {t('camera.speak')}
          </Button>
          <Button size="sm" onClick={camera.rotate} disabled={camera.calibration?.corners.length !== 4}>
            {t('camera.rotate')}
          </Button>
          <Button size="sm" onClick={() => camera.setCorners([])}>
            {t('camera.corners')}
          </Button>
        </>
      )}
      {status.kind === 'expect' && status.undo && (
        <Button size="sm" variant="primary" onClick={onUndo}>
          {t('camera.undo')}
        </Button>
      )}
    </Row>
  )
}
