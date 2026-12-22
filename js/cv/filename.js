/** Use the selected CV, never the currently active portfolio or a private job description. */
export function cvFilename(fields = [], targetRole = '') {
  const read = key => fields.find(field => field.key === key)?.text;
  const part = value => Array.from(String(value ?? '').normalize('NFKC')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, '_').replace(/^_+|_+$/g, ''))
    .slice(0, 60).join('').replace(/_+$/, '');
  const name = part(read('name'));
  const role = part(targetRole) || part(read('role'));
  return ['CV', name, role].filter(Boolean).join('_') + '.pdf';
}
