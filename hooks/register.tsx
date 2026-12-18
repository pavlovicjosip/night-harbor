import type { Register, ThemeSetArgs, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene.ts'

// Palette from night-harbor.css, section 1.
const NH = {
  bg: '#000406', // --nh-bg
  surface: '#000e14', // --nh-surface
  raised: '#0a1c24', // --nh-raised
  border: '#0f2a33', // --nh-border
  accent: '#3edae8', // --nh-accent
  text: '#d6f3f6', // --nh-text
  textMuted: '#6e9ba3', // --nh-text-muted
} as const

// .nh-sidebar / .nh-list-item:hover / .nh-muted / .nh-primary-button map onto
// the design system's surfaces, text levels and accent role.
const { theme, problems } = makeColors({
  label: 'Night Harbor',
  only: 'dark',
  roles: { accent: NH.accent, danger: '#e5576b', success: '#4fd1a0', warning: '#e8b04a', pro: '#9b8cf0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': NH.bg,
        'surface-1': NH.surface,
        'surface-2': NH.raised,
        'surface-3': NH.raised,
        'text-primary': NH.text,
        'text-secondary': '#a3cdd3',
        'text-muted': NH.textMuted,
      },
    },
  },
})

// Fonts: the app takes generic families only, so Montserrat / Inter / JetBrains
// Mono become sans for words and headings and code for code.
const STYLE: ThemeStyle = {
  Text: { fontFamily: ['sans'] },
  Heading: { fontFamily: ['sans'], fontWeight: 'semibold', letterSpacing: 0.2, color: NH.text },
  // .nh-user-message
  UserMessage: { backgroundColor: NH.raised, borderColor: NH.border, borderWidth: 1, radius: 10 },
  ToolUse: { fontFamily: ['code'] },
}

// .nh-sidebar / .nh-composer / .nh-chat: frosted panels (--nh-panel) over the skyline.
const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'night-harbor', glass: { blur: 8, tint: NH.surface, opacity: 0.78 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set
    try {
      set = await $.theme.set({ ...BASE, style: STYLE })
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENE} alt="A glowing art-deco harbor skyline at night" />
  })
}
