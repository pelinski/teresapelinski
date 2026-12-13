import myRefs from '../../bib/my-outputs.parsed.json'
import researchCites from '../../bib/research-page-citations-full.parsed.json'

const allRefs: Record<string, string> = {
	...(researchCites as Record<string, string>),
	...(myRefs as Record<string, string>),
}
console.log(allRefs)

export const Refs = ({ ids }: { ids: string[] }) => {
	const sortedIds = [...ids].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }))
	const html = sortedIds.map((id) => allRefs[id] ?? '').join('')
	if (!html) console.log('Refs: no refs found for ids', ids)
	return <div className='refs' dangerouslySetInnerHTML={{ __html: html }} />
}
