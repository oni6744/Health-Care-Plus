import sharp from 'sharp'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const currentDirectory = path.dirname(
  fileURLToPath(import.meta.url)
)

const imageDirectory = path.resolve(
  currentDirectory,
  '../src/assets/images'
)

const images = [
  'hero-doctor',
  'featured-doctors',
  'healthcare-team',
]

const widths = [480, 768]

async function generateResponsiveImages() {
  console.log('\nGenerating responsive images...\n')

  const results = []

  for (const image of images) {
    const inputPath = path.join(
      imageDirectory,
      `${image}.png`
    )

    await fs.access(inputPath)

    for (const width of widths) {
      const outputName = `${image}-${width}.webp`

      const outputPath = path.join(
        imageDirectory,
        outputName
      )

      const { data, info } = await sharp(inputPath)
        .resize({
          width,
          withoutEnlargement: true,
        })
        .webp({
          quality: 82,
          effort: 6,
        })
        .toBuffer({
          resolveWithObject: true,
        })

      try {
        await fs.writeFile(outputPath, data, {
          flag: 'wx',
        })
      } catch (error) {
        if (error.code === 'EEXIST') {
          console.log(`Already exists: ${outputName}`)
          continue
        }

        throw error
      }

      results.push({
        Image: outputName,
        Width: `${info.width}px`,
        Height: `${info.height}px`,
        Size: `${(info.size / 1024).toFixed(2)} KB`,
      })
    }
  }

  console.table(results)

  console.log(
    '\nResponsive image generation completed successfully!'
  )

  console.log(
    'All existing PNG and WebP files have been preserved.\n'
  )
}

generateResponsiveImages().catch((error) => {
  console.error('Image generation failed:', error)
  process.exitCode = 1
})