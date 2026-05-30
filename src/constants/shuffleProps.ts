export interface ShuffleTextProps {
  shuffleDirection?: 'left' | 'right' | 'up' | 'down'
  duration?: number
  animationMode?: 'random' | 'evenodd'
  shuffleTimes?: number
  ease?: string | ((t: number) => number)
  stagger?: number
  threshold?: number
  triggerOnce?: boolean
  triggerOnHover?: boolean
  respectReducedMotion?: boolean
  loop?: boolean
  loopDelay?: number
}

export const defaultShuffleProps: Required<
  Pick<
    ShuffleTextProps,
    | 'shuffleDirection'
    | 'duration'
    | 'animationMode'
    | 'shuffleTimes'
    | 'ease'
    | 'stagger'
    | 'threshold'
    | 'triggerOnce'
    | 'triggerOnHover'
    | 'respectReducedMotion'
    | 'loop'
    | 'loopDelay'
  >
> = {
  shuffleDirection: 'right',
  duration: 0.35,
  animationMode: 'evenodd',
  shuffleTimes: 1,
  ease: 'power3.out',
  stagger: 0.03,
  threshold: 0.1,
  triggerOnce: true,
  triggerOnHover: true,
  respectReducedMotion: true,
  loop: false,
  loopDelay: 0,
}
