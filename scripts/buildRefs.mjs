import fs from 'node:fs'
import { Cite, plugins } from '@citation-js/core'
import '@citation-js/plugin-csl'

const bibDir = 'content/bibliography'
const outDir = 'src/bib'

const myRefs = JSON.parse(fs.readFileSync(`${bibDir}/my-papers.json`, 'utf8'))
const xml = fs.readFileSync(`${bibDir}/apa.csl`, 'utf8')

plugins.config.get('@csl').styles.add('apa-custom', xml)
const myCite = new Cite(myRefs)

const boldName = (html) => html.replace(/Pelinski,\s(?:[A-Z]\.\s?)+/g, (m) => `<span class="underline">${m.trimEnd()}</span> `)

const out = {}
for (const r of myRefs) {
	const html = myCite.format('bibliography', {
		format: 'html',
		style: 'apa-custom',
		lang: 'en-GB',
		entry: [r.id],
		append: (e) => {
			const href = e.DOI ? `https://doi.org/${e.DOI}` : e.URL
			return href ? ` <a href="${href}" target="_blank" rel="noopener">[link]</a><br/>` : '<br/>'
		},
	})
	out[r.id] = boldName(html)
}

fs.writeFileSync(`${outDir}/my-outputs.parsed.json`, JSON.stringify(out))

const researchRefs = JSON.parse(fs.readFileSync(`${bibDir}/research-citations.json`, 'utf8'))
const researchCite = new Cite(researchRefs)

const md = fs.readFileSync('content/screens/research.md', 'utf8')
const groupRe = /\[\[?((?:\s*@[\w:.-]+\s*[,;]?)+)\]?\]/g
const keysOf = (s) => [...s.matchAll(/@([\w:.-]+)/g)].map((m) => m[1])

const citations = {}
for (const m of md.matchAll(groupRe)) {
	const keys = keysOf(m[1])
	citations[keys.join(',')] = researchCite.format('citation', {
		format: 'text',
		template: 'apa-custom',
		lang: 'en-GB',
		entry: keys,
	})
}
fs.writeFileSync(`${outDir}/research-page-citations-short.parsed.json`, JSON.stringify(citations))

const citationsFull = {}
for (const r of researchRefs) {
	const html = researchCite.format('bibliography', {
		format: 'html',
		style: 'apa-custom',
		lang: 'en-GB',
		entry: [r.id],
		append: (e) => {
			const href = e.DOI ? `https://doi.org/${e.DOI}` : e.URL
			return href ? ` <a href="${href}" target="_blank" rel="noopener">[link]</a><br/>` : '<br/>'
		},
	})
	citationsFull[r.id] = boldName(html)
}

fs.writeFileSync(`${outDir}/research-page-citations-full.parsed.json`, JSON.stringify(citationsFull))
