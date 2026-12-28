import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import HomePage from '../src/pages/HomePage.jsx'

function mediaQuery(query, matches) {
  return Object.assign(new EventTarget(), {
    media: query,
    matches,
    setMatches(value) {
      this.matches = value
      this.dispatchEvent(Object.assign(new Event('change'), { matches: value }))
    },
  })
}

let themeMedia
let viewportMedia
let themeColor

beforeEach(() => {
  window.history.replaceState(null, '', '/')
  localStorage.clear()
  document.documentElement.dataset.theme = 'light'
  delete document.documentElement.dataset.themeChoice
  themeColor = document.createElement('meta')
  themeColor.name = 'theme-color'
  document.head.append(themeColor)
  themeMedia = mediaQuery('(prefers-color-scheme: dark)', false)
  viewportMedia = mediaQuery('(max-width: 660px)', true)
  window.matchMedia = jest.fn((query) => query === viewportMedia.media ? viewportMedia : themeMedia)
})

afterEach(() => {
  themeColor.remove()
  delete document.documentElement.dataset.theme
  delete document.documentElement.dataset.themeChoice
  delete window.matchMedia
  jest.restoreAllMocks()
})

test('renders the portfolio headline, career timeline, skills, and education', () => {
  render(<HomePage />)

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/full-stack engineer.*front-end focus/i)
  const experience = screen.getByRole('region', { name: 'Experience' })
  const [latestRole, ...earlierRoles] = within(experience).getAllByRole('listitem')
  expect(latestRole).toHaveTextContent('Zeus Solutions Inc')
  expect(earlierRoles.at(-1)).toHaveTextContent('Accenture Solutions Pvt Ltd')
  expect(within(screen.getByRole('region', { name: 'Technical skills' })).getByText('Azure AI Foundry')).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Bachelor of Technology in Computer Science' })).toBeInTheDocument()
})

test('links the navigation, skip link, and project calls to action to existing sections', () => {
  render(<HomePage />)
  const nav = within(screen.getByRole('navigation', { name: 'Main' }))
  const links = [
    [nav.getByRole('link', { name: 'Projects' }), '#projects'],
    [nav.getByRole('link', { name: 'Experience' }), '#experience'],
    [nav.getByRole('link', { name: 'Skills' }), '#skills'],
    [nav.getByRole('link', { name: 'Contact' }), '#contact'],
    [screen.getByRole('link', { name: 'Skip to content' }), '#main'],
    [screen.getByRole('link', { name: 'View projects' }), '#projects'],
    [screen.getByRole('link', { name: 'See the conversational AI project' }), '#conversational-ai'],
    [screen.getByRole('link', { name: 'Back to top' }), '#top'],
  ]

  for (const [link, fragment] of links) {
    expect(link).toHaveAttribute('href', fragment)
    expect(document.getElementById(fragment.slice(1))).toBeInTheDocument()
  }
})

test('scrolls to a project when the page is opened with its fragment', () => {
  window.history.replaceState(null, '', '/#conversational-ai')
  const scrollIntoView = jest.fn()
  const original = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollIntoView')
  Object.defineProperty(Element.prototype, 'scrollIntoView', { configurable: true, value: scrollIntoView })

  try {
    render(<HomePage />)
    expect(scrollIntoView).toHaveBeenCalledTimes(1)
    expect(scrollIntoView.mock.contexts[0]).toBe(document.getElementById('conversational-ai'))
  } finally {
    if (original) Object.defineProperty(Element.prototype, 'scrollIntoView', original)
    else delete Element.prototype.scrollIntoView
  }
})

test.each([
  ['Biogas portfolio optimization', /I built reusable React and TypeScript components/i, 'gRPC'],
  ['Enterprise conversational AI', /I built the React chatbot and FastAPI endpoints/i, 'FastAPI'],
  ['Enterprise web modernization', /I built features across the UI and API/i, 'REST APIs'],
])('expands and collapses the contribution for %s', async (title, contribution, technology) => {
  const user = userEvent.setup()
  render(<HomePage />)
  const disclosure = screen.getByLabelText(`My contribution to ${title}`)
  const card = within(disclosure.closest('article'))
  const description = card.getByText(contribution)

  expect(card.getByRole('heading', { name: title })).toBeInTheDocument()
  expect(within(card.getByRole('list', { name: 'Technologies' })).getByText(technology)).toBeInTheDocument()
  expect(description).not.toBeVisible()
  await user.click(disclosure)
  expect(description).toBeVisible()
  await user.click(disclosure)
  expect(description).not.toBeVisible()
})

test('downloads the same named PDF from the header and hero', () => {
  render(<HomePage />)

  const links = screen.getAllByRole('link', { name: 'Resume' })
  expect(links).toHaveLength(2)
  for (const link of links) {
    expect(link).toHaveAttribute('download')
    expect(link).toHaveAttribute('href', './Bharath-Kumar-Guttha-Resume.pdf')
  }
})

test('exposes the intended email, LinkedIn, and GitHub links', () => {
  render(<HomePage />)

  expect(screen.getByRole('link', { name: 'bharathkumar.guttha@gmail.com' })).toHaveAttribute('href', 'mailto:bharathkumar.guttha@gmail.com')
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/bharath-kumar-guttha-38961b107/')
  expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/bharathkumarguttha')
})

test('opens the mobile menu and restores button focus when Escape closes it', async () => {
  const user = userEvent.setup()
  render(<HomePage />)
  const menu = screen.getByRole('button', { name: 'Open menu' })

  expect(menu).toHaveAttribute('aria-expanded', 'false')
  await user.click(menu)
  expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true')
  expect(within(screen.getByRole('navigation')).getByRole('link', { name: 'Projects' })).toHaveFocus()

  await user.keyboard('{Escape}')
  expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false')
  expect(menu).toHaveFocus()
})

test('closes the mobile menu after a navigation link is selected', async () => {
  const user = userEvent.setup()
  render(<HomePage />)

  await user.click(screen.getByRole('button', { name: 'Open menu' }))
  await user.click(within(screen.getByRole('navigation')).getByRole('link', { name: 'Experience' }))

  expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false')
})

test('closes the mobile menu when keyboard focus leaves the header', async () => {
  const user = userEvent.setup()
  render(<HomePage />)

  await user.click(screen.getByRole('button', { name: 'Open menu' }))
  const menu = screen.getByRole('button', { name: 'Close menu' })
  act(() => menu.focus())
  await user.tab()

  expect(screen.getByRole('link', { name: 'View projects' })).toHaveFocus()
  expect(menu).toHaveAttribute('aria-expanded', 'false')
})

test('closes the mobile menu when the viewport changes to desktop', async () => {
  const user = userEvent.setup()
  render(<HomePage />)
  await user.click(screen.getByRole('button', { name: 'Open menu' }))

  act(() => viewportMedia.setMatches(false))

  expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false')
})

test('follows system changes before remembering an explicit choice', async () => {
  const user = userEvent.setup()
  render(<HomePage />)

  expect(screen.getByRole('button', { name: 'Dark mode' })).toBeInTheDocument()
  act(() => themeMedia.setMatches(true))
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')

  await user.click(screen.getByRole('button', { name: 'Light mode' }))
  expect(document.documentElement).toHaveAttribute('data-theme', 'light')
  expect(localStorage.getItem('portfolio-theme')).toBe('light')

  act(() => themeMedia.setMatches(false))
  act(() => themeMedia.setMatches(true))
  expect(document.documentElement).toHaveAttribute('data-theme', 'light')
})

test('switches themes even when storage is unavailable', async () => {
  const user = userEvent.setup()
  jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new DOMException('Storage blocked', 'SecurityError')
  })
  render(<HomePage />)

  await user.click(screen.getByRole('button', { name: 'Dark mode' }))

  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  expect(screen.getByRole('button', { name: 'Light mode' })).toBeInTheDocument()
})
