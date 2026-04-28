import fs from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'
import { spawnSync } from 'node:child_process'

const FETCH_TIMEOUT_MS = 20000

const projectRoot = process.cwd()
const outputImages = path.join(projectRoot, 'public/assets/images')
const outputIcons = path.join(projectRoot, 'public/assets/icons')
const outputFonts = path.join(projectRoot, 'public/assets/fonts')
const tmpDir = path.join(projectRoot, '.tmp-figma-assets')

function toKebab(input) {
  return input
    .replace(/^img/, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase()
}

function detectPageName(content) {
  const m = content.match(/export default function\s+([A-Za-z0-9_]+)/)
  return m ? toKebab(m[1]) : 'unknown-page'
}

function isIconVar(name) {
  return /(vector|icon|line|symbol|social|logo|svg|tabler|path\d+)/i.test(name)
}

function inferBaseName(page, rawName, iconHint) {
  const name = rawName.replace(/^img/, '')
  const key = name.toLowerCase()

  if (key.includes('flamestarcapitalsvg3') || key.includes('flamestarsvg')) {
    return 'header-logo-flamestar-capital'
  }
  if (key.includes('socialicons')) return `${page}-footer-icon-social-icons`
  if (key.includes('cta')) return `${page}-section-image-cta`
  if (key.includes('rectangle44')) return `${page}-hero-image-background`
  if (key.includes('rectangle')) return `${page}-section-image-${toKebab(name)}`
  if (key.includes('ellipse')) return `${page}-section-image-${toKebab(name)}`
  if (key.includes('chart')) return `${page}-section-image-${toKebab(name)}`
  if (iconHint) return `${page}-icon-${toKebab(name)}`
  return `${page}-image-${toKebab(name)}`
}

function shortIdFromUrl(url) {
  const last = url.split('/').pop() || 'asset'
  return last.replace(/[^a-zA-Z0-9]/g, '').slice(0, 8).toLowerCase() || 'asset'
}

async function removeStaleOutputs(baseName) {
  const variants = ['.webp', '.png', '.jpg', '.jpeg', '.svg']
  await Promise.all(
    [outputImages, outputIcons].flatMap((dir) =>
      variants.map(async (ext) => {
        try {
          await fs.unlink(path.join(dir, `${baseName}${ext}`))
        } catch {
          // ignore missing files
        }
      }),
    ),
  )
}

function detectExt(contentType, bytes) {
  if (contentType.includes('image/svg')) return 'svg'
  if (contentType.includes('image/webp')) return 'webp'
  if (contentType.includes('image/png')) return 'png'
  if (contentType.includes('image/jpeg')) return 'jpg'
  if (bytes.slice(0, 4).toString() === '\u003csvg') return 'svg'
  if (bytes[0] === 0x89 && bytes[1] === 0x50) return 'png'
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return 'jpg'
  if (bytes.slice(8, 12).toString() === 'WEBP') return 'webp'
  return 'bin'
}

async function findContextFiles() {
  const wsRoot = path.join(os.homedir(), 'Library/Application Support/Code/User/workspaceStorage')
  const workspaceFolders = await fs.readdir(wsRoot, { withFileTypes: true })
  const all = []

  for (const entry of workspaceFolders) {
    if (!entry.isDirectory()) continue
    const chatBase = path.join(wsRoot, entry.name, 'GitHub.copilot-chat', 'chat-session-resources')
    try {
      const sessions = await fs.readdir(chatBase, { withFileTypes: true })
      for (const session of sessions) {
        if (!session.isDirectory()) continue
        const sessionPath = path.join(chatBase, session.name)
        const calls = await fs.readdir(sessionPath, { withFileTypes: true })
        for (const c of calls) {
          if (!c.isDirectory() || !c.name.startsWith('call_')) continue
          const f = path.join(sessionPath, c.name, 'content.txt')
          try {
            await fs.access(f)
            all.push(f)
          } catch {
            // noop
          }
        }
      }
    } catch {
      // noop
    }
  }

  return all
}

async function downloadFonts() {
  const fontTargets = [
    {
      url: 'https://unpkg.com/geist@1.7.0/dist/fonts/geist-sans/Geist-Variable.woff2',
      out: path.join(outputFonts, 'geist', 'geist-variable.woff2'),
    },
    {
      url: 'https://unpkg.com/geist@1.7.0/dist/fonts/geist-mono/GeistMono-Variable.woff2',
      out: path.join(outputFonts, 'geist-mono', 'geist-mono-variable.woff2'),
    },
    {
      url: 'https://rsms.me/inter/font-files/InterVariable.woff2?v=4.1',
      out: path.join(outputFonts, 'inter', 'inter-variable.woff2'),
    },
  ]

  for (const item of fontTargets) {
    await fs.mkdir(path.dirname(item.out), { recursive: true })
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS)
    let res
    try {
      res = await fetch(item.url, { signal: ctrl.signal })
    } catch {
      clearTimeout(timer)
      console.warn(`font download failed: ${item.url}`)
      continue
    }
    clearTimeout(timer)
    if (!res.ok) {
      console.warn(`font download failed: ${item.url}`)
      continue
    }
    const arr = await res.arrayBuffer()
    await fs.writeFile(item.out, Buffer.from(arr))
    console.log(`font -> ${path.relative(projectRoot, item.out)}`)
  }
}

async function run() {
  await fs.mkdir(outputImages, { recursive: true })
  await fs.mkdir(outputIcons, { recursive: true })
  await fs.mkdir(outputFonts, { recursive: true })
  await fs.mkdir(tmpDir, { recursive: true })

  await downloadFonts()

  const contextFiles = await findContextFiles()
  if (contextFiles.length === 0) {
    console.error('No Figma context files found in VS Code chat session resources.')
    process.exit(1)
  }

  const seen = new Set()
  const manifest = []

  for (const filePath of contextFiles) {
    const content = await fs.readFile(filePath, 'utf8')
    const page = detectPageName(content)
    const regex = /const\s+(\w+)\s*=\s*"(https:\/\/www\.figma\.com\/api\/mcp\/asset\/[^"]+)";/g

    for (const match of content.matchAll(regex)) {
      const rawName = match[1]
      const url = match[2]
      const dedupeKey = `${rawName}|${url}`
      if (seen.has(dedupeKey)) continue
      seen.add(dedupeKey)

      const iconHint = isIconVar(rawName)
      const baseName = `${inferBaseName(page, rawName, iconHint)}-${shortIdFromUrl(url)}`

      try {
        await removeStaleOutputs(baseName)

        const ctrl = new AbortController()
        const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS)
        let res
        try {
          res = await fetch(url, { signal: ctrl.signal })
        } catch {
          clearTimeout(timer)
          console.warn(`failed ${rawName}: request timeout or network error`)
          continue
        }
        clearTimeout(timer)
        if (!res.ok) {
          console.warn(`skip (${res.status}): ${url}`)
          continue
        }

        const contentType = res.headers.get('content-type') || ''
        const bytes = Buffer.from(await res.arrayBuffer())
        const ext = detectExt(contentType, bytes)
        const isSvg = ext === 'svg' || bytes.slice(0, 256).toString().includes('<svg')

        if (iconHint && isSvg) {
          const out = path.join(outputIcons, `${baseName}.svg`)
          await fs.writeFile(out, bytes)
          manifest.push({ page, name: rawName, type: 'icon', file: path.relative(projectRoot, out), source: url })
          console.log(`icon -> ${path.relative(projectRoot, out)}`)
          continue
        }

        if (iconHint && !isSvg) {
          console.warn(`icon is not svg, treated as image: ${rawName}`)
        }

        const tmpSource = path.join(tmpDir, `${baseName}.${ext === 'bin' ? 'png' : ext}`)
        await fs.writeFile(tmpSource, bytes)

        const outWebp = path.join(outputImages, `${baseName}.webp`)
        if (ext === 'webp') {
          await fs.writeFile(outWebp, bytes)
        } else if (ext === 'svg' || isSvg) {
          const rasterPng = path.join(tmpDir, `${baseName}.png`)
          const raster = spawnSync('rsvg-convert', ['-f', 'png', '-o', rasterPng, tmpSource], { stdio: 'pipe' })
          if (raster.status === 0) {
            const proc = spawnSync('cwebp', ['-quiet', '-q', '82', rasterPng, '-o', outWebp], { stdio: 'pipe' })
            if (proc.status !== 0) {
              console.warn(`webp conversion failed for ${rawName}, saving original ext`)
              const fallback = path.join(outputImages, `${baseName}.${ext}`)
              await fs.writeFile(fallback, bytes)
              manifest.push({ page, name: rawName, type: 'image', file: path.relative(projectRoot, fallback), source: url })
              continue
            }
          } else {
            console.warn(`svg rasterization failed for ${rawName}, saving original ext`)
            const fallback = path.join(outputImages, `${baseName}.${ext}`)
            await fs.writeFile(fallback, bytes)
            manifest.push({ page, name: rawName, type: 'image', file: path.relative(projectRoot, fallback), source: url })
            continue
          }
        } else {
          const proc = spawnSync('cwebp', ['-quiet', '-q', '82', tmpSource, '-o', outWebp], { stdio: 'pipe' })
          if (proc.status !== 0) {
            console.warn(`webp conversion failed for ${rawName}, saving original ext`)
            const fallback = path.join(outputImages, `${baseName}.${ext}`)
            await fs.writeFile(fallback, bytes)
            manifest.push({ page, name: rawName, type: 'image', file: path.relative(projectRoot, fallback), source: url })
            continue
          }
        }

        manifest.push({ page, name: rawName, type: 'image', file: path.relative(projectRoot, outWebp), source: url })
        console.log(`image -> ${path.relative(projectRoot, outWebp)}`)
      } catch (err) {
        console.warn(`failed ${rawName}: ${String(err)}`)
      }
    }
  }

  const manifestPath = path.join(projectRoot, 'public/assets/asset-manifest.json')
  await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2))
  console.log(`manifest -> ${path.relative(projectRoot, manifestPath)}`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
