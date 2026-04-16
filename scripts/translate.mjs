import fs from "fs"
import https from "https"

const API_KEY = process.env.GOOGLE_TRANSLATE_API_KEY
const SOURCE = "en"
const TARGET = "es"

// Strings that should never be translated
const SKIP_PATTERNS = [
  /^[A-Z\s\/·]+$/, // ALL CAPS labels like "BUINSOFT TECHNOLOGY"
  /^[a-z0-9.@]+$/, // emails, domains
  /^\d+$/, // pure numbers
  /^[∞×+]$/, // symbols
  /^https?:\/\//, // URLs
]

function shouldSkip(str) {
  return SKIP_PATTERNS.some((p) => p.test(str.trim()))
}

function collectLeaves(obj, path = "") {
  const leaves = []
  for (const [key, val] of Object.entries(obj)) {
    const p = path ? `${path}.${key}` : key
    if (typeof val === "string") {
      leaves.push({ path: p, value: val })
    } else if (Array.isArray(val)) {
      val.forEach((item, i) => {
        const ap = `${p}[${i}]`
        if (typeof item === "string") {
          leaves.push({ path: ap, value: item })
        } else if (item && typeof item === "object") {
          leaves.push(...collectLeaves(item, ap))
        }
      })
    } else if (val && typeof val === "object") {
      leaves.push(...collectLeaves(val, p))
    }
  }
  return leaves
}

function setByPath(obj, path, value) {
  const arrayPath = path.replace(/\[(\d+)\]/g, ".$1")
  const parts = arrayPath.split(".")
  let cur = obj
  for (let i = 0; i < parts.length - 1; i++) {
    cur = cur[parts[i]]
  }
  cur[parts[parts.length - 1]] = value
}

async function translateBatch(texts) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      q: texts,
      source: SOURCE,
      target: TARGET,
      format: "text",
    })
    const req = https.request(
      {
        hostname: "translation.googleapis.com",
        path: `/language/translate/v2?key=${API_KEY}`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(body),
        },
      },
      (res) => {
        let data = ""
        res.on("data", (chunk) => (data += chunk))
        res.on("end", () => {
          try {
            const json = JSON.parse(data)
            if (json.error) {
              console.error("API Error:", json.error)
              reject(new Error(json.error.message))
            } else {
              resolve(json.data.translations.map((t) => t.translatedText))
            }
          } catch (e) {
            reject(e)
          }
        })
      }
    )
    req.on("error", reject)
    req.write(body)
    req.end()
  })
}

async function main() {
  const en = JSON.parse(fs.readFileSync("./messages/en.json", "utf8"))
  const es = JSON.parse(JSON.stringify(en)) // deep clone

  const leaves = collectLeaves(en)
  const toTranslate = leaves.filter((l) => !shouldSkip(l.value))

  console.log(`Found ${leaves.length} strings, translating ${toTranslate.length}...`)

  const CHUNK = 100
  for (let i = 0; i < toTranslate.length; i += CHUNK) {
    const chunk = toTranslate.slice(i, i + CHUNK)
    const texts = chunk.map((l) => l.value)
    console.log(`  Batch ${Math.floor(i / CHUNK) + 1}/${Math.ceil(toTranslate.length / CHUNK)}...`)
    const translated = await translateBatch(texts)
    chunk.forEach((leaf, j) => setByPath(es, leaf.path, translated[j]))
  }

  fs.writeFileSync("./messages/es.json", JSON.stringify(es, null, 2), "utf8")
  console.log("✓ messages/es.json written")
}

main().catch(console.error)
