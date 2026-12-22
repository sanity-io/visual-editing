/**
 * Builds the key under which a resolved union type is stored in the
 * `ResolvedSchemaTypeMap`, from the path segments walked so far.
 *
 * Paths are reported to Presentation exactly as they appear on the element,
 * e.g. `sections[_key=="a"].columns[_key=="b"]`. While walking the schema the
 * path is split into segments (`['sections', '[_key=="a"]', 'columns',
 * '[_key=="b"]']`), so keyed segments must be appended without a dot,
 * otherwise items of nested arrays are looked up as
 * `sections.[_key=="a"].columns[_key=="b"]` and never resolve.
 */
export function getResolvedTypeKey(segments: string[]): string {
  return segments.reduce(
    (key, segment) =>
      segment.startsWith('[') ? key + segment : key ? `${key}.${segment}` : segment,
    '',
  )
}
