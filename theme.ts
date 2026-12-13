/**
 * Karrigo — design tokens, v2
 *
 * Semantic tokens with matched light and dark modes.
 * Components reference roles (`surface`, `textSecondary`) — never raw hex.
 * Switching mode swaps the palette underneath; no component changes.
 */

/* ------------------------------------------------------------------
   THE ACCENT
   One hue, two tones. This is not two brand colours — it is the same
   colour at the two lightnesses each background needs.

     accent      #C6F432   the lime. FILL ONLY. Identical in both modes.
     onAccent    #12180A   the only text colour allowed on top of accent.
     accentText  varies    the lime used AS text or an icon.

   Why accentText has to vary:
     #C6F432 on #FFFFFF  = 1.4:1   unreadable, fails WCAG badly
     #C6F432 on #0E0F0D  = 14.8:1  excellent
     #4E6B00 on #FFFFFF  = 7.1:1   passes AA and AAA
------------------------------------------------------------------ */

const accent = {
  base:     '#C6F432',
  on:       '#12180A',
  darkTone: '#4E6B00',   // accent-as-text on light backgrounds
} as const;

/** The warm second accent. Not `danger` — it never means an error. It marks
 *  the kitchen end of a route, a kitchen that has not opened yet, and the
 *  decorative circles. Identical in both modes, like the lime. */
const accentWarm = '#FF6A2B';

/** Text on the dark panels. Warmer than white, which reads clinical against
 *  the lime. Used at full strength for headings and at 50–66% for body copy
 *  and labels — set those with an opacity utility, not a second token. */
const cream = '#FFF4D6';

export const dark = {
  bg:              '#0E0F0D',
  surface:         '#1A1C19',
  surfaceRaised:   '#242621',
  border:          '#2E312C',
  borderStrong:    '#3A3C38',
  /** A form field's outline: neutral grey, so it reads as an edge and not as
   *  a tint of the page. The focused field takes the darker of the pair —
   *  still grey, but plainly the one being typed in. */
  fieldBorder:       '#4A4A4A',
  fieldBorderActive: '#8A8A8A',

  /* --- The ops ground -------------------------------------------------
     The admin panel is a different surface from the marketing site, and in
     light mode it inverts the site's relationship: the site is white with
     grey cards, ops is a grey field carrying white cards. A dense table of
     live orders needs its rows to lift off the page; a marketing section
     does not. Dark mode is near enough to the site's that these three are
     only a shade apart from `bg`/`surface` — kept separate so tuning the
     ops density never moves the marketing pages. */
  opsBg:             '#0E0F0D',
  opsSurface:        '#161814',
  opsSurfaceRaised:  '#1D201B',

  text:            '#FFFFFF',
  textSecondary:   '#8E9189',
  textTertiary:    '#6E7169',

  /** Marketing copy on the dark panels. The app's own dark screens keep
   *  `text` — this is the website's warmer voice, not a second UI colour. */
  cream,

  accent:          accent.base,
  onAccent:        accent.on,
  accentText:      accent.base,     // lime reads fine on dark
  accentWarm,

  danger:          '#FF6B4A',
  dangerBg:        'rgba(255,107,74,0.14)',
  dangerText:      '#FF8E74',

  /* --- Status, for the ops dashboard ---------------------------------
     `danger` above already carries "this is broken". These three carry the
     rest of a dispatcher's vocabulary, and they are roles, not decoration:

       warning  something is drifting and a person should look — a late
                order, a kitchen that has not accepted, a rider over the
                cash limit.
       success  settled and needs nothing — delivered, paid out, approved.
       info     in motion and on track — picked up, on the way, online.

     Each pairs with a Bg tint for chips. On dark the tint is the colour
     itself at 15%; on light it is a solid pale, because a translucent
     wash over white cards greys out rather than tints. */
  warning:         '#FFB547',
  warningBg:       'rgba(255,181,71,0.15)',
  success:         '#5FD4A4',
  successBg:       'rgba(95,212,164,0.15)',
  info:            '#7AB8FF',
  infoBg:          'rgba(122,184,255,0.15)',

  /** Toggle knob. White in both modes — it rides on accent or on borderStrong. */
  knob:            '#FFFFFF',

  /** Device bezel on the marketing pages. Mockup furniture, not product UI.
   *  Near-black with a hairline of white over it, so the frame reads as glass
   *  and metal against the dark hero panel rather than as a flat outline. */
  bezel:           '#171815',

  /** Skin tone in the illustrations, as drawn by unDraw. Identical in both
   *  modes — a person does not change colour with the theme. */
  illustrationSkin: '#ED9DA0',

  scrim:           'rgba(14,15,13,0.62)',

  /* See the note in the light palette. Pack shots are drawn for a pale
     ground, so these stay pale in both modes. */
  tintWarm:        '#F6D9CB',
  tintCool:        '#D6E7F2',
  tintSun:         '#F4EBC6',
} as const;

export const light = {
  bg:              '#FFFFFF',
  /** The marketing page's ground, and the chips that sit on the white cards
   *  standing on it. Deliberately darker than a near-white: the site is a
   *  field of white cards, and they need something to stand on. */
  surface:         '#DEDEDE',
  surfaceRaised:   '#EDEBDF',
  border:          '#E4E7DE',
  borderStrong:    '#D3D7CB',
  /** See the note in the dark palette. */
  fieldBorder:       '#C4C4C4',
  fieldBorderActive: '#8C8C8C',

  /** See the note in the dark palette. */
  opsBg:             '#E9E9E5',
  opsSurface:        '#FFFFFF',
  opsSurfaceRaised:  '#F3F3EF',

  text:            '#0E0F0D',
  textSecondary:   '#6F7565',
  textTertiary:    '#8A8F7C',

  cream,

  accent:          accent.base,     // fill stays identical
  onAccent:        accent.on,
  accentText:      accent.darkTone, // darker tone for text and icons
  accentWarm,

  danger:          '#C0391C',
  dangerBg:        '#FFEDE8',
  dangerText:      '#C0391C',

  /** See the note in the dark palette. Every one of these is darkened to
   *  carry text on a white card — the dark tones would fail on white the
   *  same way the lime does. #9A5F00 on white is 5.2:1, #1F7A55 is 4.9:1,
   *  #2A5FA0 is 6.6:1. All pass AA at body size. */
  warning:         '#9A5F00',
  warningBg:       '#FFF3DE',
  success:         '#1F7A55',
  successBg:       '#E3F7EE',
  info:            '#2A5FA0',
  infoBg:          '#E6F0FC',

  knob:            '#FFFFFF',
  bezel:           '#0A0B09',   // see the note in the dark palette
  illustrationSkin: '#ED9DA0',

  scrim:           'rgba(14,15,13,0.45)',

  /* Pale grounds behind grocery pack shots and empty photo spots. */
  tintWarm:        '#F6D9CB',
  tintCool:        '#D6E7F2',
  tintSun:         '#F4EBC6',
} as const;

/* ------------------------------------------------------------------
   FOREST — the dark panels, when the whole site is in dark mode
   In light mode the website's dark panels (hero, areas, footer, nav pill)
   are near-black cards on a pale page. Switch the page to dark and those
   same panels would melt into it, so they take a deep shade of the accent's
   own hue instead: still unmistakably dark, still carrying lime and cream
   at full strength, and recognisably Karrigo rather than a generic grey.

   Hue 92, the lime's hue, desaturated and pulled right down in lightness.
   Only what differs from `dark` is listed; everything else (status colours,
   accents, the bezel) is inherited, because those roles do not change with
   the ground they sit on.

   Checked against WCAG: white on bg 15.2:1, textSecondary on bg 7.9:1 and
   on surface 6.5:1, textTertiary on bg 5.6:1 and on surface 4.6:1, lime on
   bg 11.8:1. All pass AA at body size.
------------------------------------------------------------------ */

export const forest = {
  ...dark,
  bg:              '#1B2A0F',
  surface:         '#283918',
  surfaceRaised:   '#344922',
  border:          '#3E542B',
  borderStrong:    '#4E6539',
  fieldBorder:       '#5B6C4B',
  fieldBorderActive: '#92A97E',
  textSecondary:   '#B2BFA6',
  textTertiary:    '#93A187',
} as const;

/* ------------------------------------------------------------------
   COMPONENT RULES — identical in both modes
   These are what keep the two themes feeling like one product.
------------------------------------------------------------------ */

export const rules = {
  /** Primary button: accent fill, onAccent label. Same in both modes. */
  buttonPrimary:   { bg: 'accent',        label: 'onAccent' },
  /** Secondary: raised surface. Reads correctly in either mode. */
  buttonSecondary: { bg: 'surfaceRaised', label: 'text' },
  /** Outline: transparent with a border. */
  buttonOutline:   { bg: 'transparent',   label: 'text', border: 'borderStrong' },
  /** Ghost: text only, no fill. */
  buttonGhost:     { bg: 'transparent',   label: 'textSecondary' },

  input:      { bg: 'surface',       text: 'text', placeholder: 'textTertiary' },
  card:       { bg: 'surface',       border: 'border' },
  selected:   { bg: 'accent',        label: 'onAccent' },
  activeTab:  { underline: 'accent', label: 'text' },
  divider:    'border',
} as const;

/* ------------------------------------------------------------------
   WHICH MODE, WHERE
   Not by system preference. By screen purpose, so it is predictable.
------------------------------------------------------------------ */

export const modeByScreen = {
  dark: [
    'splash', 'signUp', 'verifyCode', 'locationPermission',
    'nameAddress', 'welcome', 'orderPlaced', 'tracking',
    'orderProblem', 'noRiders', 'runningLate',
  ],
  light: [
    'home', 'restaurant', 'dish', 'search', 'cart', 'checkout',
    'payment', 'orderHistory', 'orderDetail', 'rate',
    'account', 'addresses', 'notifications', 'help',
  ],
} as const;

/**
 * The rule in one line:
 *   DARK  = moments where the app is doing something and you are waiting.
 *   LIGHT = moments where you are reading, choosing, or comparing.
 *
 * Onboarding, order placed, tracking and failures are dark: they are
 * full-screen single-message states, and dark makes them feel like the
 * app is holding the moment.
 *
 * Menus, carts, receipts and settings are light: dense text you scan,
 * and light is easier to read in sunlight, which is most of Makurdi.
 *
 * v1 ignores the system dark-mode setting entirely. Every screen has one
 * mode. Both palettes exist so that adding a system toggle later is a
 * config change rather than a redesign.
 */

export const font = {
  family: 'Plus Jakarta Sans',
  weight: { light: '300', regular: '400', medium: '500', semibold: '600',
            bold: '700', extrabold: '800' },
} as const;

export const type = {
  display: { size: 25, lineHeight: 27, letterSpacing: -1.1, weight: '600' },
  h1:      { size: 22, lineHeight: 24, letterSpacing: -0.9, weight: '600' },
  h2:      { size: 17, lineHeight: 21, letterSpacing: -0.5, weight: '600' },
  h3:      { size: 14, lineHeight: 18, letterSpacing: -0.2, weight: '600' },
  body:    { size: 13, lineHeight: 21, letterSpacing: 0,    weight: '300' },
  bodyMed: { size: 13, lineHeight: 18, letterSpacing: 0,    weight: '400' },
  label:   { size: 12, lineHeight: 16, letterSpacing: 0,    weight: '500' },
  caption: { size: 11, lineHeight: 17, letterSpacing: 0,    weight: '300' },
  micro:   { size: 10, lineHeight: 15, letterSpacing: 0,    weight: '300' },
  button:  { size: 14, lineHeight: 18, letterSpacing: -0.2, weight: '600' },
  price:   { size: 13, lineHeight: 17, letterSpacing: -0.2, weight: '600' },
} as const;

/**
 * The scale above is phone-sized — it is the app's. The marketing site is read
 * on desktop as often as on a phone, so it gets its own, larger scale. Each
 * entry has a `-small` sibling for narrow screens; pair them as
 * `text-hero-small md:text-hero`.
 */
export const marketingType = {
  /** Headings are 800 across the site — the lime and the near-black do the
   *  shouting on the panels, and a lighter heading beside them reads unfinished.
   *  Letter-spacing is the design's em value multiplied out at each size. */
  hero:          { size: 84, lineHeight: 82, letterSpacing: -3.8, weight: '800' },
  heroSmall:     { size: 40, lineHeight: 39, letterSpacing: -1.8, weight: '800' },
  /** A page-level section heading on the light ground. */
  section:       { size: 56, lineHeight: 56, letterSpacing: -2.2, weight: '800' },
  sectionSmall:  { size: 30, lineHeight: 30, letterSpacing: -1.2, weight: '800' },
  /** A heading inside a dark panel — smaller, because the panel already
   *  carries the emphasis the size would otherwise have to. */
  panel:         { size: 48, lineHeight: 49, letterSpacing: -1.9, weight: '800' },
  panelSmall:    { size: 28, lineHeight: 29, letterSpacing: -1.1, weight: '800' },
  /** A heading inside one of the two offer cards. */
  cardTitle:     { size: 36, lineHeight: 38, letterSpacing: -1.3, weight: '800' },
  cardTitleSmall:{ size: 25, lineHeight: 26, letterSpacing: -0.9, weight: '800' },
  /** The closing call to action, the largest type on the page after the hero. */
  cta:           { size: 62, lineHeight: 62, letterSpacing: -2.8, weight: '800' },
  ctaSmall:      { size: 30, lineHeight: 30, letterSpacing: -1.4, weight: '800' },

  /** The single numeral on the areas panel — a graphic, not a heading. */
  bigNumber:     { size: 240, lineHeight: 187, letterSpacing: -19, weight: '800' },
  bigNumberSmall:{ size: 140, lineHeight: 109, letterSpacing: -11, weight: '800' },

  /** The hero headline when it shares the row with the device renders. */
  heroSplit:     { size: 68, lineHeight: 68, letterSpacing: -3.1, weight: '800' },

  lede:          { size: 18.5, lineHeight: 29, letterSpacing: 0,  weight: '500' },
  ledeSmall:     { size: 15.5, lineHeight: 24, letterSpacing: 0,  weight: '500' },
  /** Body copy inside a panel or a card. */
  panelBody:     { size: 15.5, lineHeight: 24, letterSpacing: 0,  weight: '500' },
  siteBody:      { size: 15, lineHeight: 22.5, letterSpacing: 0,  weight: '500' },
  siteLabel:     { size: 13.5, lineHeight: 21, letterSpacing: 0,  weight: '500' },
  /** Names and questions — the bold-but-not-heading tier. */
  siteTitle:     { size: 17.5, lineHeight: 21, letterSpacing: -0.35, weight: '700' },
  siteQuestion:  { size: 15.5, lineHeight: 20, letterSpacing: 0,  weight: '700' },
  siteAnswer:    { size: 14.5, lineHeight: 23, letterSpacing: 0,  weight: '500' },
  siteChip:      { size: 12.5, lineHeight: 16, letterSpacing: 0,  weight: '600' },
  navLink:       { size: 14, lineHeight: 18, letterSpacing: 0,    weight: '600' },
  siteButton:    { size: 14.5, lineHeight: 18, letterSpacing: 0,  weight: '700' },
  stat:          { size: 21, lineHeight: 21, letterSpacing: -0.6, weight: '800' },
  statLabel:     { size: 12, lineHeight: 16, letterSpacing: 0,    weight: '500' },
  eyebrow:       { size: 11.5, lineHeight: 16, letterSpacing: 0.46, weight: '700' },
  /** The wordmark. Its own entry because it is a mark, not a heading — it
   *  never changes size with the rest of the scale. */
  logo:          { size: 20, lineHeight: 20, letterSpacing: -0.9, weight: '800' },
} as const;

/** Body copy is 300 on dark, 400 on light — thin type disappears on white. */
export const bodyWeightByMode = { dark: '300', light: '400' } as const;

/** `section` is the gap between marketing sections — the app scale tops out
 *  at 28px, which is right inside a screen and far too tight between them. */
export const space  = { xs:4, sm:8, md:12, lg:16, xl:20, xxl:28, screenX:18,
                        /** Between marketing sections: `section` on a desktop
                         *  width, `sectionSm` once the page is narrow. */
                        sectionSm:48, section:88,
                        /** Inside the marketing page's big blocks. The panels
                         *  are wide, so their inner padding is a scale of its
                         *  own rather than the top of the app's. Each pairs
                         *  with `xxl` at narrow widths. */
                        padHeroX:54, padHero:64, padPanel:60, padCard:42,
                        padCta:68, padPageEnd:44, gapWide:52 } as const;
export const radius = { field:15, card:15, sheet:20, header:24, otp:13, pill:999, icon:20,
                        /** Marketing furniture: the hero's stat pills, the
                         *  four-step cards, a card's inset image, the device. */
                        chip:18, step:26, slot:24, device:58, deviceSm:34,
                        /** The marketing page's big inset "panel" corners —
                         *  hero, footer and other full-bleed-feeling blocks
                         *  that sit inset from the page edge with generous
                         *  rounding. Distinct from `card` (15px), which is
                         *  for dense in-page cards like kitchen tiles. */
                        panelXs:22, panelSm:30, panelMd:36, panelLg:44 } as const;
export const size   = { buttonHeight:46, fieldHeight:46, backButton:29, featureIcon:64, logo:30,
                        /** The website's widest content column. */
                        page:1400,
                        /** The hero and app-download device renders. */
                        phoneTall:540, phoneShort:470, phoneDisc:460 } as const;

/** Below this the site's nav links hide behind a Menu button. */
export const breakpoint = { nav: 821 } as const;

/** Shadows only exist in light mode. Dark uses surface steps for depth. */
export const shadow = {
  light: { shadowColor:'#0A0B09', shadowOpacity:0.08, shadowRadius:12,
           shadowOffset:{width:0,height:4}, elevation:3 },
  dark:  null,
} as const;

export const motion = {
  fast:150, normal:220, slow:400, easing:'ease-out',
  /** Gap between staggered entrance animations. Keep it small — this is a
   *  content site, not a showreel, and every delay is a delay to reading. */
  stagger: 70,
  /** How far an element travels as it fades in. */
  rise: 14,
  /** One full cycle of the hero devices' buzz: a short shake burst and a long
   *  rest. The rest is most of it — a phone that never stops ringing is noise. */
  buzz: 3800,
  /** One hop of the order notification: a bounce and a smaller settling hop. */
  bounce: 2400,
} as const;

export default { dark, light, forest, rules, modeByScreen, font, type, space, radius, size, shadow, motion, breakpoint };
