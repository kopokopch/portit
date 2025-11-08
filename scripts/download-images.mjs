import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import https from 'https'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const imagesListPath = path.resolve(__dirname, 'images.json')
const outDir = path.resolve(__dirname, '..', 'src', 'assets', 'images', 'projects')

if (!fs.existsSync(imagesListPath)) {
  console.error('images.json not found at', imagesListPath)
  process.exit(1)
}

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
}

ensureDir(outDir)

/**
 * Download a file via HTTPS
 */
function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest)
    https
      .get(url, (res) => {
        if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          // handle redirects
          return resolve(download(res.headers.location, dest))
        }
        if (res.statusCode !== 200) {
          file.close()
          fs.unlink(dest, () => {})
          return reject(new Error(`Failed ${url} -> HTTP ${res.statusCode}`))
        }
        res.pipe(file)
        file.on('finish', () => file.close(resolve))
      })
      .on('error', (err) => {
        file.close()
        fs.unlink(dest, () => {})
        reject(err)
      })
  })
}

/**
 * Sanitize a file name
 */
function safeName(url) {
  const u = new URL(url)
  let base = path.basename(u.pathname)
  // Include short hash from URL to avoid collisions
  const hash = u.pathname.split('/').slice(-2, -1)[0]
  if (hash && !base.startsWith(hash)) base = `${hash}-${base}`
  return base.replace(/[^a-zA-Z0-9._-]/g, '_')
}

const urls = JSON.parse(fs.readFileSync(imagesListPath, 'utf-8'))

;(async () => {
  console.log(`Downloading ${urls.length} images to`, outDir)
  let ok = 0, fail = 0
  for (const url of urls) {
    const name = safeName(url)
    const dest = path.join(outDir, name)
    if (fs.existsSync(dest)) {
      console.log('skip', name)
      ok++
      continue
    }
    try {
      await download(url, dest)
      console.log('ok  ', name)
      ok++
    } catch (e) {
      console.warn('fail', name, e.message)
      fail++
    }
  }
  console.log(`Done. Success: ${ok}, Failed: ${fail}`)
})()
