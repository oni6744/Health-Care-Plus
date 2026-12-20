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

const outputDirectory = path.join(
  imageDirectory,
  'doctors'
)

const inputImage = path.join(
  imageDirectory,
  'featured-doctors.png'
)

const portraitSizes = [350, 700]

async function generateDoctorPortraits() {
  console.log('\nGenerating doctor portraits...\n')

  const metadata = await sharp(inputImage).metadata()

  const { width, height } = metadata

  if (!width || !height || width !== height * 3) {
    throw new Error(
      `Expected a 3:1 image. Found ${width}x${height}.`
    )
  }

  if (height < 700) {
    throw new Error(
      'The original image is too small for 700px portraits.'
    )
  }

  await fs.mkdir(outputDirectory, {
    recursive: true,
  })

  const results = []

  for (let index = 0; index < 3; index++) {
    const doctorId = index + 1

    for (const size of portraitSizes) {
      const fileName = `doctor-${doctorId}-${size}.webp`

      const outputPath = path.join(
        outputDirectory,
        fileName
      )

      const { data, info } = await sharp(inputImage)
        .extract({
          left: index * height,
          top: 0,
          width: height,
          height,
        })
        .resize({
          width: size,
          height: size,
          fit: 'cover',
          withoutEnlargement: true,
        })
        .webp({
          quality: 85,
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
          console.log(`Already exists: ${fileName}`)
          continue
        }

        throw error
      }

      results.push({
        Doctor: doctorId,
        Image: fileName,
        Width: info.width,
        Height: info.height,
        Size: `${(info.size / 1024).toFixed(2)} KB`,
      })
    }
  }

  console.table(results)

  console.log(
    '\nDoctor portrait generation completed successfully!'
  )

  console.log(
    'All original images have been preserved.\n'
  )
}

generateDoctorPortraits().catch((error) => {
  console.error('Portrait generation failed:', error.message)
  process.exitCode = 1
})