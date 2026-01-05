export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Project Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'technologies',
      title: 'Technologies',
      type: 'array',
      of: [{type: 'string'}],
    },
    {
      name: 'screenshots',
      title: 'Screenshots',
      type: 'array',
      of: [{type: 'image', options: {hotspot: true}}],
      description: 'Upload multiple images for project preview',
    },
    {
      name: 'video',
      title: 'Video URL',
      type: 'url',
      description: 'Link to project demo video (e.g. Google Drive or YouTube)',
    },
    {
      name: 'liveDemo',
      title: 'Live Demo URL',
      type: 'url',
    },
    {
      name: 'github',
      title: 'GitHub Repository',
      type: 'url',
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          'Full-Stack Web Application',
          'Frontend Web Application',
          'Robot',
          'Mobile Application',
          'Machine Learning',
          'Image Processing',
        ],
      },
    },
    {
      name: 'type',
      title: 'Type',
      type: 'string',
    },
  ],
  preview: {
    select: {
      title: 'name',
      media: 'screenshots.0',
    },
  },
}
