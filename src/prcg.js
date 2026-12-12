// Only these four fields from a CPU row belong in a WU status link.
// The API may return numbers. Route parameters must be single values.
export function wuQuery({project, run, clone, gen}) {
  const query = {project, run, clone, gen}
  for (const v of Object.values(query)) {
    if (typeof v !== 'string' && typeof v !== 'number') return
    if (!/^\d+$/.test(v)) return
  }
  return query
}
