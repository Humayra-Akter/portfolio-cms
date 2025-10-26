import {createClient} from '@sanity/client'
import fs from 'fs'
import path from 'path'

// 🧠 Update these values with your own:
const client = createClient({
  projectId: '8484m3tb', // your sanity project ID
  dataset: 'production', // your dataset
  token: 'YOUR_SANITY_WRITE_TOKEN', // get from manage.sanity.io -> API tokens -> "Editor" token
  useCdn: false,
})

const jsonPath = './projects.json'
const imagesDir = './project' // where all your screenshots are stored

async function uploadImages() {
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'))

  for (const project of data) {
    console.log(`🚀 Uploading images for: ${project.name}`)

    const uploadedImages = []

    for (const img of project.screenshots) {
      const imgPath = path.join(imagesDir, path.basename(img))

      if (!fs.existsSync(imgPath)) {
        console.warn(`⚠️ Missing image: ${imgPath}`)
        continue
      }

      try {
        const asset = await client.assets.upload('image', fs.createReadStream(imgPath), {
          filename: path.basename(imgPath),
        })

        uploadedImages.push({
          _type: 'image',
          asset: {_type: 'reference', _ref: asset._id},
        })
      } catch (err) {
        console.error(`❌ Failed to upload ${imgPath}:`, err.message)
      }
    }

    // Update document in sanity
    try {
      await client
        .patch(project._id || `auto-${project.id}`) // if no _id, you can give temporary ones
        .set({screenshots: uploadedImages})
        .commit()

      console.log(`✅ Updated screenshots for ${project.name}`)
    } catch (err) {
      console.error(`❌ Failed to update ${project.name}:`, err.message)
    }
  }

  console.log('🎉 All images processed successfully!')
}

uploadImages()
