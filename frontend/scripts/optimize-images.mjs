import sharp from 'sharp'
import { stat, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import console from 'node:console'

const imageDirectory = fileURLToPath(
  new URL('../src/assets/images/', import.meta.url)
)

const images = [
  {
    name: 'hero-doctor',
    width: 1100,
    quality: 84,
  },
  {
    name: 'featured-doctors',
    width: 2100,
    quality: 84,
  },
  {
    name: 'healthcare-team',
    width: 1100,
    quality: 84,
  },
]

function formatSize(bytes) {
  return `${(bytes / 1024).toFixed(2)} KB`
}

async function optimizeImages() {
  let totalOriginalSize = 0
  let totalOptimizedSize = 0

  const results = []

  console.log('\nStarting image optimization...\n')

  for (const image of images) {
    const inputPath = join(
      imageDirectory,
      `${image.name}.png`
    )

    const outputPath = join(
      imageDirectory,
      `${image.name}.webp`
    )

    const originalFile = await stat(inputPath)

    const optimizedBuffer = await sharp(inputPath)
      .resize({
        width: image.width,
        withoutEnlargement: true,
      })
      .webp({
        quality: image.quality,
        effort: 6,
      })
      .toBuffer()

    await writeFile(outputPath, optimizedBuffer, {
      flag: 'wx',
    })

    const optimizedFile = await stat(outputPath)

    const reduction =
      ((originalFile.size - optimizedFile.size) /
        originalFile.size) *
      100

    totalOriginalSize += originalFile.size
    totalOptimizedSize += optimizedFile.size

    results.push({
      Image: image.name,
      Original: formatSize(originalFile.size),
      Optimized: formatSize(optimizedFile.size),
      Reduction: `${reduction.toFixed(2)}%`,
    })
  }

  console.table(results)

  const totalReduction =
    ((totalOriginalSize - totalOptimizedSize) /
      totalOriginalSize) *
    100

  console.log('\nImage optimization completed successfully!')
  console.log('Original size:', formatSize(totalOriginalSize))
  console.log('Optimized size:', formatSize(totalOptimizedSize))
  console.log('Total reduction:', `${totalReduction.toFixed(2)}%`)
  console.log('\nOriginal PNG files have been preserved.')
}

await optimizeImages()