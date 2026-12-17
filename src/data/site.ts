/**
 * Editable draft.
 *
 * This file owns the name, links, about copy, work cards, and stack.
 * Components only render it. Rewrite the about paragraphs here — the page
 * does not mark them as a draft.
 *
 * Work cards are unfinished on purpose. Leave `writeup` null until a note
 * exists (the page shows a dashed Write-up chip, not a link). Set it to a
 * full http(s) URL when the note is real, and set `placeholder` to false
 * when the card is no longer a stand-in.
 *
 * The fine-tune card names supervised fine-tuning. Change that title and
 * summary if the method is preference tuning instead.
 *
 * Do not add papers, employers, scores, token counts, or other measurements
 * that are not real.
 *
 * Sharing: set `siteUrl` to the live Pages origin with no trailing slash.
 * WhatsApp, X, LinkedIn, and Facebook need that absolute URL for the
 * preview image. User site: https://eddieabasi.github.io
 * Project site: https://eddieabasi.github.io/<repo>
 */

export type LinkKind = 'profile' | 'email' | 'phone'

export type SiteLink = {
  kind: LinkKind
  label: string
  href: string
  display: string
  external: boolean
}

export type SectionId = 'about' | 'work' | 'stack' | 'contact'

export type SectionMeta = {
  id: SectionId
  index: string
  label: string
}

export type WorkItem = {
  title: string
  summary: string
  tags: string[]
  github: string
  writeup: string | null
  placeholder: boolean
}

export type PracticeTool = {
  name: string
  detail: string | null
  use: string
}

export type ShareMeta = {
  /** Live origin for Open Graph / Twitter, no trailing slash. */
  siteUrl: string
  pageTitle: string
  description: string
  /** Path under `public/`, e.g. `/og.png`. */
  imagePath: string
  imageWidth: number
  imageHeight: number
  imageAlt: string
  imageType: string
  /** X / Twitter handle without the @. */
  xHandle: string
}

export type Site = {
  name: string
  title: string
  tagline: string
  email: string
  phoneDisplay: string
  phoneHref: string
  github: string
  linkedin: string
  x: string
  share: ShareMeta
  links: SiteLink[]
  nav: SectionMeta[]
  about: {
    paragraphs: string[]
    focusLabel: string
    focus: string[]
  }
  work: WorkItem[]
  stack: {
    training: { label: string; note: string | null; items: string[] }
    research: { label: string; note: string | null; items: string[] }
    practice: { label: string; note: string | null; items: PracticeTool[] }
  }
  contact: {
    note: string
  }
  architectUrl: string
  architectLabel: string
}

const name = 'Eddie Otudor'
const title = 'LLM Research Engineer / PyTorch Developer'
const email = 'edbeeotudor@gmail.com'
const phoneDisplay = '+234 706 350 9393'
const phoneTel = '+2347063509393'
const github = 'https://github.com/eddieabasi'
const linkedin = 'https://linkedin.com/in/realeddiebee'
const x = 'https://x.com/realeddiebee'
const xHandle = 'realeddiebee'
const tagline =
  'I train and evaluate language models in PyTorch. The work is the training loop, the data that feeds it, and an evaluation that says what it actually measured.'
const pageTitle = `${name} — LLM Research Engineer`
const description =
  'Eddie Otudor is an LLM research engineer and PyTorch developer. He trains and evaluates language models.'

export const site: Site = {
  name,
  title,
  tagline,
  email,
  phoneDisplay,
  phoneHref: `tel:${phoneTel}`,
  github,
  linkedin,
  x,
  share: {
    // Live production origin (Vercel custom domain).
    siteUrl: 'https://eddieotudor.com',
    pageTitle,
    description,
    imagePath: '/og.png',
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: `${name} — ${title}`,
    imageType: 'image/png',
    xHandle,
  },
  links: [
    {
      kind: 'profile',
      label: 'GitHub',
      href: github,
      display: 'GitHub',
      external: true,
    },
    {
      kind: 'profile',
      label: 'LinkedIn',
      href: linkedin,
      display: 'LinkedIn',
      external: true,
    },
    {
      kind: 'profile',
      label: 'X',
      href: x,
      display: 'X',
      external: true,
    },
    {
      kind: 'email',
      label: 'Email',
      href: `mailto:${email}`,
      display: email,
      external: false,
    },
    {
      kind: 'phone',
      label: 'Phone',
      href: `tel:${phoneTel}`,
      display: phoneDisplay,
      external: false,
    },
  ],
  nav: [
    { id: 'about', index: '01', label: 'About' },
    { id: 'work', index: '02', label: 'Work' },
    { id: 'stack', index: '03', label: 'Stack' },
    { id: 'contact', index: '04', label: 'Contact' },
  ],
  about: {
    paragraphs: [
      'Most of that work is ordinary and particular: a training loop in PyTorch, data that has to be right before it is fast, and checks that tell me the run is still the one I started.',
      'I read papers closely enough to reproduce them. I am interested in mechanistic interpretability, and in alignment and safety.',
    ],
    focusLabel: 'Focus',
    focus: [
      'Training loops in PyTorch',
      'Data',
      'Evaluation',
      'Reproducing papers',
    ],
  },
  work: [
    {
      title: 'Continued pretraining',
      summary:
        'A placeholder for continued pretraining: the PyTorch training loop, the data pipeline, and how the run is checked. Measurements belong here only after a run has produced them.',
      tags: ['PyTorch', 'Python', 'CUDA', 'Hugging Face', 'tokenizers'],
      github: `${github}/continued-pretraining-placeholder`,
      writeup: null,
      placeholder: true,
    },
    {
      title: 'Supervised fine-tuning',
      summary:
        'A placeholder for a fine-tune. The method is supervised fine-tuning. The data has to get the task, the target, and the split right; that is what the loop will learn.',
      tags: ['PyTorch', 'Python', 'Hugging Face', 'tokenizers'],
      github: `${github}/supervised-finetune-placeholder`,
      writeup: null,
      placeholder: true,
    },
    {
      title: 'Evaluation',
      summary:
        'A placeholder for evaluation as a practice. Benchmarks are tasks to read, error analysis is part of the result, and a single score does not show where the failures are.',
      tags: ['PyTorch', 'Python'],
      github: `${github}/evaluation-placeholder`,
      writeup: null,
      placeholder: true,
    },
    {
      title: 'Paper reproduction',
      summary:
        'An open slot for implementing a paper: the method, the setup, and where the code and the description part ways. The paper’s name goes on this card when the reproduction is real.',
      tags: ['PyTorch', 'Python'],
      github: `${github}/paper-reproduction-placeholder`,
      writeup: null,
      placeholder: true,
    },
  ],
  stack: {
    training: {
      label: 'Training',
      note: null,
      items: ['PyTorch', 'Python', 'CUDA', 'Hugging Face', 'tokenizers'],
    },
    research: {
      label: 'Research',
      note: 'Interests',
      items: [
        'Mechanistic interpretability',
        'Alignment and safety',
        'Evaluation',
      ],
    },
    practice: {
      label: 'Practice',
      note: 'Tools in use',
      items: [
        {
          name: 'Tinker',
          detail: 'Thinking Machines',
          use: 'for fine-tuning',
        },
        {
          name: 'Runpod',
          detail: null,
          use: 'for compute',
        },
      ],
    },
  },
  contact: {
    note: 'I am open to research-engineering work on training, evaluation, and reproductions.',
  },
  architectUrl: 'https://architect.eddieotudor.com',
  architectLabel: 'Agentic architect work',
}
