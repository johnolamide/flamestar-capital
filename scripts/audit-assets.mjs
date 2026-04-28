import fs from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'

const projectRoot = process.cwd()
const FETCH_TIMEOUT_MS = 10000

function shortIdFromUrl(url) {
  const last = url.split('/').pop() || 'asset'
  return last.replace(/[^a-zA-Z0-9]/g, '').slice(0, 8).toLowerCase() || 'asset'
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

async function getReferencedUrls() {
  const files = await findContextFiles()
  const regex = /const\s+\w+\s*=\s*"(https:\/\/www\.figma\.com\/api\/mcp\/asset\/[^"]+)";/g
  const set = new Set()

  for (const file of files) {
    const text = await fs.readFile(file, 'utf8')
    for (const m of text.matchAll(regex)) set.add(m[1])
  }

  return [...set]
}

async function isReachable(url) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS)
  try {
    const res = await fetch(url, { method: 'GET', signal: ctrl.signal })
    clearTimeout(timer)
    return res.ok
  } catch {
    clearTimeout(timer)
    return false
  }
}

async function getPresentIds() {
  const ids = new Set()
  for (const rel of ['public/assets/images', 'public/assets/icons']) {
    const dir = path.join(projectRoot, rel)
    try {
      const files = await fs.readdir(dir)
      for (const f of files) {
        const m = f.match(/-([a-z0-9]{8})\.(webp|svg|png|jpg|jpeg)$/i)
        if (m) ids.add(m[1].toLowerCase())
      }
    } catch {
      // noop
    }
  }
  return ids
}

async function main() {
  const urls = await getReferencedUrls()
  const expectedIds = new Set(urls.map(shortIdFromUrl))

  // Strict parity should be measured against currently reachable Figma URLs.
  const reachable = []
  for (const u of urls) {
    if (await isReachable(u)) reachable.push(u)
  }
  const reachableIds = new Set(reachable.map(shortIdFromUrl))

  const presentIds = await getPresentIds()
  const missingFromReachable = [...reachableIds].filter((id) => !presentIds.has(id))

  let imageFiles = 0
  let iconFiles = 0
  let fontFiles = 0

  try {
    imageFiles = (await fs.readdir(path.join(projectRoot, 'public/assets/images'))).length
  } catch {
    // noop
  }
  try {
    iconFiles = (await fs.readdir(path.join(projectRoot, 'public/assets/icons'))).length
  } catch {
    // noop
  }
  try {
    const fontDirs = await fs.readdir(path.join(projectRoot, 'public/assets/fonts'), { withFileTypes: true })
    for (const d of fontDirs) {
      if (d.isDirectory()) {
        fontFiles += (await fs.readdir(path.join(projectRoot, 'public/assets/fonts', d.name))).length
      } else {
        fontFiles += 1
      }
    }
  } catch {
    // noop
  }

  console.log(
    JSON.stringify(
      {
        referencedUrlsTotal: urls.length,
        referencedIdsTotal: expectedIds.size,
        reachableUrlsTotal: reachable.length,
        reachableIdsTotal: reachableIds.size,
        presentIdsTotal: presentIds.size,
        missingFromReachableCount: missingFromReachable.length,
        sampleMissingFromReachable: missingFromReachable.slice(0, 20),
        fileCounts: {
          images: imageFiles,
          icons: iconFiles,
          fonts: fontFiles,
        },
      },
      null,
      2,
    ),
  )
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
