const KNOWN = {
  id: 'Unique identifier',
  uuid: 'UUID identifier',
  name: 'Name',
  email: 'Email address',
  phone: 'Phone number',
  address: 'Physical address',
  city: 'City name',
  state: 'State or province',
  country: 'Country name',
  zip: 'ZIP/postal code',
  postal_code: 'Postal code',
  created_at: 'Creation timestamp',
  updated_at: 'Last update timestamp',
  deleted_at: 'Deletion timestamp',
  timestamp: 'Timestamp',
  date: 'Date value',
  time: 'Time value',
  status: 'Current status',
  type: 'Type identifier',
  url: 'URL',
  link: 'Link URL',
  image: 'Image URL',
  avatar: 'Avatar image URL',
  title: 'Title',
  description: 'Description',
  content: 'Content body',
  body: 'Body content',
  message: 'Message text',
  error: 'Error details',
  code: 'Code value',
  token: 'Authentication token',
  key: 'Key identifier',
  value: 'Value',
  label: 'Display label',
  slug: 'URL slug',
  price: 'Price amount',
  amount: 'Amount',
  quantity: 'Quantity',
  count: 'Count',
  total: 'Total amount',
  active: 'Active status flag',
  enabled: 'Enabled flag',
  visible: 'Visibility flag',
  is_active: 'Active status flag',
  is_deleted: 'Deletion flag',
  first_name: 'First name',
  last_name: 'Last name',
  username: 'Username',
  password: 'Password (hashed)',
  role: 'User role',
  permissions: 'Permission list',
  data: 'Data payload',
  meta: 'Metadata',
  config: 'Configuration',
  settings: 'Settings',
  tags: 'Tags list',
  categories: 'Categories list',
};

export function inferDescription(key) {
  const lower = key.toLowerCase().replace(/-/g, '_');
  if (KNOWN[lower]) return KNOWN[lower];
  for (const [k, v] of Object.entries(KNOWN)) {
    if (lower.endsWith('_' + k) || lower.startsWith(k + '_')) return v;
  }
  return key
    .replace(/_/g, ' ')
    .replace(/([A-Z])/g, ' $1')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}
