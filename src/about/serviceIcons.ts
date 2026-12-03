import type { ComponentType, SVGProps } from 'react'
import type { AboutService } from '../content'
import { DatabaseIcon, DeliveryIcon, FrontendIcon } from '../icons'

/** One icon per "What I do" card; shared by About and Home. */
export const serviceIcons: Record<AboutService['icon'], ComponentType<SVGProps<SVGSVGElement>>> = {
  frontend: FrontendIcon,
  backend: DatabaseIcon,
  delivery: DeliveryIcon,
}
