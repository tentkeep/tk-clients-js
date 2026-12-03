import { describe, expect, it } from 'vitest'
import page from '../../src/clients/page.js'

describe('page summary integration', () => {
  it('extracts metadata and links from Farmhouse on Boone', async () => {
    const url = 'https://www.farmhouseonboone.com'
    const result = await page.summary(url, { timeout: 45_000 })

    expect(result.url).toBe(url)
    expect(result.title).toMatch(/farmhouse on boone/i)
    expect(result.description).toEqual(expect.any(String))
    expect(result.description?.length).toBeGreaterThan(0)
    expect(result.image).toMatch(/^https?:\/\//)
    expect(result.icon).toMatch(/^https?:\/\//)
    expect(result.elements?.title).toMatch(/farmhouse on boone/i)
    expect(result.elements?.meta).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ name: 'description' }),
      ]),
    )
    expect(result.elements?.anchors?.length).toBeGreaterThan(0)
    expect(result.headers).toBeDefined()
    expect(result.allowsIFrame).toBe(!result.headers?.['x-frame-options'])
    expect(result.features).toEqual(expect.any(Array))
  }, 90_000)
})
