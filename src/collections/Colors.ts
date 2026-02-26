export const Colors: CollectionConfig = {
  slug: 'colors',
  admin: {
    useAsTitle: 'name',
  },
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Color Name',
    },
    {
      name: 'hex',
      type: 'text',
      required: true,
      label: 'Hex Code',
      admin: {
        description: 'e.g., #D4A574',
      },
    },
    {
      name: 'preview',
      type: 'upload',
      relationTo: 'media',
      label: 'Color Preview (Optional)',
    },
  ],
};