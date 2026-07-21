import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"

const appOutputDir = join(process.cwd(), ".next", "server", "app")

const checks = [
  { route: "/blog", lang: "en" },
  { route: "/blog/edge-rendering-control-planes", lang: "en" },
  { route: "/blog/vi", lang: "vi" },
  { route: "/blog/vi/edge-rendering-control-planes", lang: "vi" },
]

function artifactPath(route) {
  const routePath = route.slice(1)
  const candidates = [
    join(appOutputDir, `${routePath}.html`),
    join(appOutputDir, routePath, "index.html"),
  ]

  return candidates.find(existsSync) ?? candidates[0]
}

let hasFailure = false

for (const { route, lang } of checks) {
  const filePath = artifactPath(route)
  const expected = `<html lang="${lang}">`

  if (!existsSync(filePath)) {
    console.error(`FAIL ${route}: ${filePath} is missing; expected ${expected}`)
    hasFailure = true
    continue
  }

  const html = readFileSync(filePath, "utf8")
  const languagePattern = new RegExp(`<html\\b[^>]*\\blang=["']${lang}["']`)

  if (!languagePattern.test(html)) {
    console.error(`FAIL ${route}: ${filePath}; expected ${expected}`)
    hasFailure = true
    continue
  }

  console.log(`PASS ${route}: ${filePath} has ${expected}`)
}

if (hasFailure) process.exitCode = 1
