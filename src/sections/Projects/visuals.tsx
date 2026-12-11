import { BrowserFrame, PhoneFrame } from '@/components/ui/DeviceFrames'
import { ResponsiveImage } from '@/components/ui/ResponsiveImage'
import type { Shot } from '@/data/projects'

interface VisualProps {
  shots: Shot[]
  alts: Record<string, string>
}

/** Três celulares em leque; abrem um pouco mais quando o card recebe hover. */
export function PhoneFan({ shots, alts }: VisualProps) {
  const [left, center, right] = shots
  const phone = 'w-[8rem] sm:w-[8.8rem] md:w-[9.2rem]'
  const sizes = '(min-width: 768px) 148px, 128px'
  return (
    <div className="relative flex h-full items-end justify-center pt-10">
      <div className="absolute bottom-0 translate-x-[-58%] translate-y-6 -rotate-[9deg] transition-transform duration-500 ease-(--ease-out-soft) group-hover/card:translate-x-[-66%] group-hover/card:-rotate-[12deg]">
        <PhoneFrame className={phone}>
          <ResponsiveImage
            image={left.image}
            alt={alts[left.id] ?? ''}
            sizes={sizes}
            className="h-full w-full object-cover object-top"
          />
        </PhoneFrame>
      </div>
      <div className="absolute bottom-0 translate-x-[58%] translate-y-6 rotate-[9deg] transition-transform duration-500 ease-(--ease-out-soft) group-hover/card:translate-x-[66%] group-hover/card:rotate-[12deg]">
        <PhoneFrame className={phone}>
          <ResponsiveImage
            image={right.image}
            alt={alts[right.id] ?? ''}
            sizes={sizes}
            className="h-full w-full object-cover object-top"
          />
        </PhoneFrame>
      </div>
      <div className="relative translate-y-3 transition-transform duration-500 ease-(--ease-out-soft) group-hover/card:-translate-y-0">
        <PhoneFrame className={phone}>
          <ResponsiveImage
            image={center.image}
            alt={alts[center.id] ?? ''}
            sizes={sizes}
            className="h-full w-full object-cover object-top"
          />
        </PhoneFrame>
      </div>
    </div>
  )
}

/** Página em uma janela de navegador, com a versão mobile sobreposta. */
export function BrowserVisual({ shots, alts, url }: VisualProps & { url: string }) {
  const desktop = shots.find((s) => s.frame === 'browser')!
  const mobile = shots.find((s) => s.frame === 'phone')
  return (
    <div className="relative flex h-full min-w-0 items-center justify-center px-6 pt-8 pb-4">
      <BrowserFrame
        url={url}
        className="w-full min-w-0 max-w-[34rem] transition-transform duration-500 ease-(--ease-out-soft) group-hover/card:-translate-y-1"
      >
        <ResponsiveImage
          image={desktop.image}
          alt={alts[desktop.id] ?? ''}
          sizes="(min-width: 1024px) 520px, 90vw"
          className="aspect-[16/10] w-full object-cover object-top"
        />
      </BrowserFrame>
      {mobile ? (
        <div className="absolute right-4 -bottom-6 transition-transform duration-500 ease-(--ease-out-soft) group-hover/card:-translate-y-2 sm:right-8">
          <PhoneFrame className="w-[5.6rem] rounded-[1.4rem] p-[0.35rem] sm:w-[6.4rem] [&>div]:rounded-[1.1rem]">
            <ResponsiveImage
              image={mobile.image}
              alt={alts[mobile.id] ?? ''}
              sizes="104px"
              className="h-full w-full object-cover object-top"
            />
          </PhoneFrame>
        </div>
      ) : null}
    </div>
  )
}
