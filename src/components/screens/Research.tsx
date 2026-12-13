import Markdown from 'markdown-to-jsx'
import ResearchContent from '../../../content/screens/research.md?raw'
import citations from '../../bib/research-page-citations-short.parsed.json'

import { Hl } from '../shared/Hl'
import { Refs } from '../shared/Refs'
import { OutputSection } from '../outputs/OutputSection'
import { useOutputs, useUI } from '../shared/Hooks'

// overrides Hl and citations
const groupRe = /\[\[?((?:\s*@[\w:.-]+\s*[,;]?)+)\]?\]/g
const keysOf = (s: string): string[] => [...s.matchAll(/@([\w:.-]+)/g)].flatMap((m) => (m[1] ? [m[1]] : []))

const citedIds = new Set<string>()
const content = ResearchContent.replace(groupRe, (_, inner: string) => {
	const keys = keysOf(inner)
	keys.forEach((k: string) => citedIds.add(k))
	return `<Cite keys="${keys.join(',')}" />`
})

console.log('citedIds', citedIds)

const Cite = ({ keys }: { keys: string }) => <span className='cite'>{(citations as Record<string, string>)[keys] ?? `[${keys}]`}</span>

const overrides = { Hl, Cite }

export const Research: React.FC<{}> = () => {
	const { Papers, Talks, Workshops, Dissemination, Gigs } = useOutputs(['Papers', 'Talks', 'Workshops', 'Dissemination', 'Gigs'])
	const { setOpen } = useUI()
	return (
		<>
			<span className='screen-title'>📚 Research</span>
			<div>
				<Markdown options={{ overrides }}>{content}</Markdown>
				<OutputSection id='papers' label='📑 Papers'>
					{Papers &&
						Object.entries(Papers).map(([group, ids]) => (
							<section key={group}>
								<Hl color='red'>{group}</Hl>
								<Refs ids={ids} />
							</section>
						))}
				</OutputSection>
				<OutputSection id='talks' label='🎤 Invited talks and lectures'>
					{Talks && <Refs ids={Talks} />}
				</OutputSection>
				<OutputSection id='workshops' label='🪢 Workshops'>
					{Workshops && <Refs ids={Workshops} />}
				</OutputSection>
				<OutputSection id='gigs' label='🎛️ Performance archive'>
					{Gigs &&
						Gigs.map(({ id, description, date, links }) => (
							<>
								<li key={id}>
									{description} ({date}){' '}
									{links &&
										links.map((link: { linkName: string; url: string }, index: number) => (
											<a key={index} href={link.url} target='_blank' rel='noopener noreferrer'>
												{link.linkName}
											</a>
										))}
								</li>
								<br />
							</>
						))}
				</OutputSection>
				<OutputSection id='dissemination' label='💬 Dissemination'>
					{Dissemination &&
						Dissemination.map(({ id, description, date, url }) => (
							<>
								<li key={id}>
									{description} ({date}){' '}
									{url && (
										<a href={url} target='_blank' rel='noopener noreferrer'>
											{url}
										</a>
									)}
								</li>
								<br />
							</>
						))}
				</OutputSection>
				<br /> <br />
				<Refs ids={[...citedIds]} />
			</div>

			{Object.values(open).some(Boolean) && (
				<span className='h-red clickable collapse-all' onClick={() => setOpen({})}>
					[-] collapse all [-]
				</span>
			)}
		</>
	)
}
