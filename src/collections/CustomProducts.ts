export const CustomProducts: CollectionConfig = {
  slug: 'custom-products',
  admin: {
    useAsTitle: 'customerName',
  },
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  fields: [
    {
      name: 'customerName',
      type: 'text',
      required: true,
    },
    {
      name: 'customerEmail',
      type: 'email',
      required: true,
    },
    {
      name: 'customerPhone',
      type: 'text',
    },
    {
      name: 'categorySlug',
      type: 'text',
      required: true,
    },
    {
      name: 'images',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    {
      name: 'dimensions',
      type: 'object',
      fields: [
        {
          name: 'height',
          type: 'number',
          required: true,
        },
        {
          name: 'width',
          type: 'number',
          required: true,
        },
        {
          name: 'length',
          type: 'number',
          required: true,
        },
        {
          name: 'unit',
          type: 'select',
          options: ['mm', 'cm', 'inch', 'foot'],
          required: true,
        },
      ],
    },
    {
      name: 'color',
      type: 'relationship',
      relationTo: 'colors',
      required: true,
    },
    {
      name: 'additionalNotes',
      type: 'textarea',
    },
    {
      name: 'status',
      type: 'select',
      options: ['pending', 'in-progress', 'completed'],
      defaultValue: 'pending',
    },
  ],
};