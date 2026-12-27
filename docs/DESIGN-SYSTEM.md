# OYL Design System

**Status:** Approved visual direction; implementation pending  
**Selected homepage concept:** Modern Dashboard (Concept 2)  
**Product:** OYL — Own Your Life

This document records the approved visual direction for OYL. It is a design specification, not evidence that these styles have already been implemented in the application.

## 1. Design direction

**Modern Dashboard — Premium Light Glassmorphism + Modern Minimalism**

OYL should feel modern, clear, calm, premium, and encouraging. The interface combines practical personal-development tools with an optional immersive fantasy world.

The selected direction balances:
- Minimal Glass: clarity and focus.
- Modern Dashboard: useful information hierarchy and everyday productivity.
- Fantasy Gateway: atmosphere and visual storytelling, reserved mainly for the world experience.

Real-life progress must remain the primary focus of the home dashboard.

## 2. Color tokens

| Token | Value | Usage |
|---|---|---|
| Background | `#FAFAFA` | Main app background |
| Surface | `#FFFFFF` | Cards, sheets, content panels |
| Primary text | `#111111` | Headings and important content |
| Secondary text | `#6B7280` | Supporting labels |
| Primary accent | `#E5484D` | Primary actions, key progress, selected states |
| Accent dark | `#C92F3A` | Pressed/strong red states where needed |
| Soft accent | `#FCEEEF` | Subtle red-tinted backgrounds |
| Neutral surface | `#F3F4F6` | Secondary panels and controls |
| Border | `#E5E7EB` | Dividers and card outlines |

Red is an accent, not a background color for large areas. Do not reintroduce the previous blue-and-gold theme as the default OYL identity.

## 3. Typography

- **Interface:** Inter.
- **Fantasy display headings:** Cinzel, used sparingly.
- Use clear hierarchy, comfortable line height, and readable sizes on narrow phones.
- Do not use decorative fantasy typography for everyday tasks, forms, financial figures, or long reading content.

## 4. Glassmorphism rules

Use glass selectively:
- Floating navigation or compact navigation surfaces.
- Selected summary or highlight panels.
- Modal overlays, sheets, and contextual controls.
- Small decorative layers around the fantasy-world entry point.

Glass treatment may use translucent white, a subtle border, restrained backdrop blur, and soft shadow.

Do not:
- Apply glass to every card or every screen.
- Put long text or critical data over busy imagery.
- rely on blur alone to separate content.
- use low-contrast translucent text.
- make blur or animation essential to understanding state.

Provide a solid-surface fallback. Prioritize contrast, legibility, and performance over decorative effects.

## 5. Dashboard composition

The selected Modern Dashboard should prioritize:
1. Greeting and concise personal context.
2. Today's progress with a clear completion summary.
3. A small set of high-value summaries (goals, learning, habits, finance or other user-selected modules).
4. Today's plan / next actions.
5. A visible but optional entry into the personal fantasy world.
6. Simple navigation to the main OYL areas.

The dashboard must be configurable over time. Do not show every metric at once; prioritize the user's selected life areas and current goals. Avoid overwhelming the user with excessive cards, charts, badges, or XP decoration.

## 6. Real-life and fantasy visual balance

- Daily productivity screens remain light, practical, and fast to scan.
- Real-life tasks, goals, habits, and progress use plain language.
- The fantasy world may use richer illustration, atmospheric backgrounds, and more expressive typography.
- Fantasy surfaces retain OYL's red, white, black, and neutral identity; do not default to the retired blue-and-gold palette.
- Clearly distinguish fictional story status from real-life records and achievements.

## 7. Mobile, accessibility, and performance

- Design mobile-first, starting with narrow phone widths.
- Keep touch targets comfortably usable (aim for at least 44 CSS px).
- Maintain readable contrast and visible focus/selected states.
- Respect reduced-motion preferences; animations must be optional and brief.
- Avoid large always-running blur layers, heavy parallax, and unnecessary animation.
- Lazy-load large fantasy artwork and use lightweight fallbacks.
- Ensure the interface remains understandable when blur, transparency, or imagery is unavailable.

## 8. Status and implementation rule

- The Modern Dashboard concept has been selected and this visual direction is approved.
- The generated concept image is a reference for direction, not production-ready screen source.
- No claim is made that the app's components, styles, navigation, or responsive behavior have been updated.
- Implement visual changes in a separate, scoped update after the current data-safety and MVP reliability work is verified.
- Before implementation, inspect existing components and styles, preserve current data behavior, and test the result on narrow mobile layouts.
