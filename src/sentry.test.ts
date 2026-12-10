import { describe, test, expect, afterEach, mock } from 'bun:test'
// Import the test helpers first: they install the DOM globals that
// panic-overlay (loaded by '@screenly/edge-apps') needs at import time.
import { setupScreenlyMock, resetScreenlyMock } from '@screenly/edge-apps/test'
import * as edgeApps from '@screenly/edge-apps'

const setupSentry = mock(() => {})

mock.module('@screenly/edge-apps', () => ({ ...edgeApps, setupSentry }))

describe('Sentry setup', () => {
  afterEach(async () => {
    const { stopClock } = await import('./live')
    stopClock()
    resetScreenlyMock()
    setupSentry.mockClear()
  })

  test('init() sets up Sentry under the asset-metadata-app name', async () => {
    setupScreenlyMock({ hostname: 'srly-abc123' })
    const { default: init } = await import('./app')

    await init()

    expect(setupSentry).toHaveBeenCalledTimes(1)
    expect(setupSentry).toHaveBeenCalledWith('asset-metadata-app')
  })
})
