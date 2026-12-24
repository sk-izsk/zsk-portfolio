// Builds the site, then writes every page as finished HTML. Search engines, link previews and AI
// tools read a page without running its JavaScript, so everything has to be in the HTML already.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const DIST = 'dist'
const SERVER_DIST = 'node_modules/.tmp/server'
const LANGUAGES = ['en', 'fr']

const readJson = async (file) => JSON.parse(await readFile(file, 'utf8'))

const write = async (file, text) => {
  const target = path.join(DIST, file)

  await mkdir(path.dirname(target), { recursive: true })
  await writeFile(target, text)
}

const fill = (template, { language, head, body, dataFiles }) => {
  // The browser starts on the data right away, not after the scripts have arrived.
  const preloads = dataFiles.map(
    (file) => `<link rel="preload" as="fetch" href="${file}" crossorigin="anonymous">`,
  )
  const replacements = [
    ['<html lang="en">', `<html lang="${language}">`],
    [/<title>.*?<\/title>/s, `${head}${preloads.join('')}`],
    ['<div id="root"></div>', `<div id="root">${body}</div>`],
  ]

  return replacements.reduce((html, [placeholder, replacement]) => {
    // A function, so that a "$" in the text stays a "$".
    const filled = html.replace(placeholder, () => replacement)

    if (filled === html && !(placeholder === '<html lang="en">' && language === 'en')) {
      throw new Error(`index.html has no ${placeholder}`)
    }

    return filled
  }, template)
}

// Both builds read this, so the prebuilt pages ask for the same files as the scripts do.
process.env.APP_VERSION = new Date().toISOString()

await build()
await build({
  build: { ssr: 'src/entry-server.tsx', outDir: SERVER_DIST, emptyOutDir: true },
  logLevel: 'warn',
})

const { getAllPaths, getPortfolioFiles, getSiteFiles, mergePortfolioData, renderPage } =
  await import(pathToFileURL(path.resolve(SERVER_DIST, 'entry-server.js')).href)
const template = await readFile(path.join(DIST, 'index.html'), 'utf8')
const common = await readJson('public/portfolio-data-common.json')

// One at a time: the language is shared by the whole process.
for (const language of LANGUAGES) {
  const translations = await readJson(`public/portfolio-data-translations-${language}.json`)
  const data = mergePortfolioData(common, translations)
  const folder = language === 'en' ? '' : `${language}/`
  const home = language === 'en' ? 'index.html' : `${language}.html`
  const pages = [
    ...getAllPaths(data).map((address) => ({
      path: address,
      file: address === '/' ? home : `${folder}${address.slice(1)}.html`,
    })),
    { path: '/404', file: `${folder}404.html` },
  ]

  for (const page of pages) {
    const { head, body } = await renderPage(page.path, language, common, translations)
    const dataFiles = getPortfolioFiles(language)

    await write(page.file, fill(template, { language, head, body, dataFiles }))
  }

  if (language === 'en') {
    for (const [file, text] of Object.entries(getSiteFiles(data))) {
      await write(file, text)
    }
  }

  console.log(`Wrote ${pages.length} pages in ${language}`)
}

await rm(SERVER_DIST, { recursive: true, force: true })
process.exit(0)
