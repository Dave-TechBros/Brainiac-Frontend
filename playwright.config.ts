import { defineConfig, devices } from '@playwright/test'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

function chromiumPath(): string | undefined {
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH) return process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
  try {
    return execFileSync('which', ['chromium'], { encoding: 'utf8' }).trim()
  } catch {
    return undefined
  }
}

function fontConfigPath(): string | undefined {
  if (process.env.FONTCONFIG_FILE) return process.env.FONTCONFIG_FILE
  const etcConfig = '/etc/fonts/fonts.conf'
  if (existsSync(etcConfig) && readFileSync(etcConfig, 'utf8').includes('/nix/store/')) return etcConfig
  if (!existsSync('/nix/store')) return undefined
  for (const entry of readdirSync('/nix/store')) {
    if (!/fontconfig-\d/.test(entry)) continue
    const candidate = join('/nix/store', entry, 'etc/fonts/fonts.conf')
    if (existsSync(candidate) && readFileSync(candidate, 'utf8').includes('<dir>/nix/store/')) return candidate
  }
  return undefined
}

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 45_000,
  expect: { timeout: 8_000 },
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
    launchOptions: {
      executablePath: chromiumPath(),
      env: { ...process.env, ...(fontConfigPath() ? { FONTCONFIG_FILE: fontConfigPath() } : {}) },
    },
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
})
