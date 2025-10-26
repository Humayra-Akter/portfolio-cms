export default {
  name: 'certificate',
  title: 'Certificate',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Certificate Title',
      type: 'string',
      validation: (Rule) => Rule.required().min(5).max(300),
    },
    {
      name: 'image1',
      title: 'Front Image',
      type: 'image',
      options: {hotspot: true},
      validation: (Rule) => Rule.required(),
      description: 'Main/first certificate image (default state)',
    },
    {
      name: 'image2',
      title: 'Hover Image',
      type: 'image',
      options: {hotspot: true},
      description: 'Optional hover image (used on hover effect)',
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Academic', value: 'academic'},
          {title: 'Competition', value: 'competition'},
          {title: 'Hackathon', value: 'hackathon'},
          {title: 'Organizing', value: 'organizing'},
          {title: 'Course', value: 'course'},
          {title: 'Volunteering', value: 'volunteering'},
          {title: 'Participation', value: 'participation'},
          {title: 'Award', value: 'award'},
          {title: 'Other', value: 'other'},
        ],
      },
    },
    {
      name: 'year',
      title: 'Year',
      type: 'string',
      description: 'Year the certificate was achieved (e.g., 2024)',
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image1',
    },
  },
}
