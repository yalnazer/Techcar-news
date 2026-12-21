# 07 - UI/UX spec (v1 draft)

Final brand (name, logo, accent color) is TBD. Build everything on design tokens so branding changes in one place. Do not copy layouts, text, or visuals from reference sites.

## 1. Design principles
1. Speed first: text readable before images load; skeletons; zero layout shift (ads included).
2. Arabic-first: RTL is the default layout, English is a first-class locale.
3. Scannable: every item answers in 5 seconds: what happened, how sure are we, why it matters.
4. Trust is visible: source, confidence tag, updated time, AI-assisted label.
5. Devices are objects, not just text: colors, specs, internals, 3D.
6. Calm: few colors, generous spacing, no pop-ups that block reading.

## 2. What makes it different (our signature patterns)
- Confidence tag on every news item: Official, Reported, Leak, Rumor (color + icon + text, never color only).
- "Quick take" box at the top of news: 3 bullets (what is new, why it matters, what to expect).
- Story timeline for evolving stories (rumor -> leak -> official -> review).
- Device card inside articles: mini specs, color dots, 3D thumbnail, "Compare" button.
- "What changed vs last year" spec-diff table for successor devices.
- "Buy or wait" box on launches (price by region when verified, alternatives).
- Reader controls: font size, reading mode, listen (text-to-speech), "explain simply" summary (labeled AI).

## 3. Visual system (design tokens)
```css
:root{
  --color-bg:#FFFFFF; --color-surface:#F6F7F9; --color-text:#0F172A; --color-muted:#475569; --color-border:#E2E8F0;
  --color-accent:#0E7C86;            /* placeholder, brand TBD; verify contrast >= 4.5:1 for text */
  --color-accent-contrast:#FFFFFF;
  --tag-official:#15803D; --tag-reported:#1D4ED8; --tag-leak:#B45309; --tag-rumor:#7C3AED; --color-danger:#B91C1C;
  --radius-sm:8px; --radius-md:12px; --radius-lg:20px;
  --space-1:4px; --space-2:8px; --space-3:12px; --space-4:16px; --space-6:24px; --space-8:32px;
}
[data-theme="dark"]{ --color-bg:#0B1020; --color-surface:#121A30; --color-text:#E5E7EB; --color-muted:#94A3B8; --color-border:#22304D; }
```
- Fonts (open license, self-hosted, subset, `font-display: swap`): Arabic: IBM Plex Sans Arabic (alternatives: Noto Sans Arabic, Readex Pro). Latin: Inter.
- Type scale: 14, 16, 18, 20, 24, 32, 40. Arabic article body 18-20px, line-height about 1.9. Headlines tight, max 2 lines on mobile cards.
- Icons: one outline icon set (e.g. Lucide). Images: 16:9 hero, 1:1 and 4:5 for cards, always with credit.

## 4. Layout
- Mobile-first. Breakpoints: 360, 600, 900, 1200, 1440. 12-column grid on desktop.
- Article column about 680px for readability. Ads only in reserved slots with fixed height.
- Use CSS logical properties everywhere; icons that imply direction must mirror in RTL.

## 5. Web information architecture
Header: logo, main categories (Phones, Apple, AI, Hardware, Gaming, Apps, Cars, Reviews, Guides), search, language switch, theme toggle. Mobile: hamburger + search.
Pages: Home, Category, Tag, Article, Author, Search, Device (Phase 3), Compare (Phase 3), Brand, About, Contact, Advertise, Privacy, 404.

## 6. Key screens (mobile wireframes)
```
HOME                         ARTICLE                       DEVICE (Phase 3)
[logo]      [search][menu]   [< back]        [share][save] [< back]            [compare]
[chips: All Phones AI ...]   [OFFICIAL] Phones              [ 3D viewer / poster ]
[ HERO story image   ]       Title (max 3 lines)            [color dots]  Midnight Black
 Title + tag + time          By Author - Updated 2h - AI-assisted?  [chipset][RAM][battery][display]
[Latest feed: compact cards] [hero image + credit]           [Specs accordion: Display...]
[Trending 24h: rail]         [Quick take: 3 bullets]         [Internals toggle]
[Device spotlight: rail]     Body...                         [Related news]
[Rumor mill: rail]           [Device card] [Source box]      [Alternatives]
[Newsletter]                 [Related stories]
[bottom tabs in apps]
```

## 7. Components (build in code, document in Storybook)
Button, IconButton, Chip, Tag (confidence), Card (hero, standard, compact, device), Rail (horizontal scroller), Tabs, Accordion, SpecTable, SwatchPicker, Search field with suggestions, Skeleton, Toast, BottomSheet, Banner (offline), Pagination or infinite scroll, Breadcrumbs, ShareSheet, AdSlot, ConsentBanner.

## 8. States
Loading (skeletons), empty (helpful message + action), error (plain message + retry), offline (banner + cached content), slow 3D (poster image + spinner).

## 9. Motion
150-250 ms, ease-out, subtle. Respect reduced motion. No auto-playing video with sound.

## 10. Accessibility
WCAG 2.2 AA, visible focus, touch targets >= 48dp Android / 44pt iOS, screen reader labels in Arabic and English, color never the only signal, captions for video.

## 11. Voice and Arabic style guide
- Modern Standard Arabic, clear and energetic; keep product/brand names in Latin script (e.g. iPhone, Snapdragon).
- Numbers in specs use Western digits (0-9) for consistency; units after the number (6.7 inch, 5000 mAh). Default currency SAR; show USD when the source is global.
- Headlines state the news, not clickbait. Rumors are labeled in the headline or standfirst.
- Always credit sources; corrections appear at the bottom with date.

## 12. Content templates
News (short), Analysis, Review, Buying guide, How-to, Rumor/Leak, Spec sheet, Event live blog.

## 13. Microcopy (examples, final copy TBD)
| Key | Arabic | English |
|---|---|---|
| read_more | اقرأ المزيد | Read more |
| compare | قارن | Compare |
| view_3d | شاهد بالـ 3D | View in 3D |
| colors | الألوان المتوفرة | Available colors |
| show_internals | اعرض المكونات الداخلية | Show internals |
| ai_assisted | تمت المساعدة بالذكاء الاصطناعي ومراجعة المحرر | AI-assisted, editor reviewed |
| source | المصدر | Source |
| rumor | إشاعة | Rumor |

## 14. Implementation order (for the agent)
Tokens -> typography/fonts -> layout shell (header, footer, RTL) -> cards and tags -> article page -> home -> category/search -> device page -> compare -> 3D viewer.
