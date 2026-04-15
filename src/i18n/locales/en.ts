export default {
  header: {
    title:      'My Store',
    itemCount:  '{{count}} item',
    itemCount_plural: '{{count}} items',
    portrait:   'Portrait',
    landscape:  'Landscape',
    product:'Products'
  },
  search: {
    placeholder: 'Search by title or tag (min 3 chars)…',
    waitHint:    'Type {{count}} more character to search…',
    waitHint_plural: 'Type {{count}} more characters to search…',
    results:     '{{count}} result for "{{query}}"',
    results_plural: '{{count}} results for "{{query}}"',
  },
  sort: {
    default: 'Sort by Price',
    asc:     'Price: Low–High',
    desc:    'Price: High–Low',
  },
  actions: {
    selectAll:     'Select All',
    deselectAll:   'Deselect All',
    delete:        'Delete',
    deleteCount:   'Delete ({{count}})',
    edit:          'Edit',
    done:          'Done',
    selectedCount: '{{count}} selected',
  },
  swipe: {
    edit:   'Edit',
    delete: 'Delete',
  },
  edit: {
    title:         'Edit Product',
    titleLabel:    'Title',
    priceLabel:    'Price',
    save:          'Save',
    cancel:        'Cancel',
    titleRequired: 'Title is required',
    invalidPrice:  'Enter a valid price',
  },
  toast: {
    deleted:       '{{count}} item deleted',
    deleted_plural:'{{count}} items deleted',
    updated:       '"{{title}}" updated',
  },
  empty: {
    noProducts: 'No products found',
    searching:  'Type {{count}} more character to search',
    searching_plural: 'Type {{count}} more characters to search',
  },
  tags: {
    all: 'All',
  },
  detail: {
    tags:     'Tags',
    info:     'Product Info',
    id:       'ID',
    category: 'Category',
    status:   'Status',
    inStock:  'In Stock',
  },
  language: {
    title:   'Language',
    en:      'English',
    ar:      'Arabic',
    restart: 'Restart Required',
    restartMsg: 'The app needs to restart to apply the language direction change.',
    restartBtn: 'Restart Now',
    cancel:  'Cancel',
  },
};
