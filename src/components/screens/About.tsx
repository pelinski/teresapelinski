import { type JSX } from 'react'
import Markdown from 'markdown-to-jsx'
import AboutContent from '../../../content/screens/about.md?raw'
import { Hl } from '../shared/Hl'

const overrides = { Hl }

export const About = (): JSX.Element => (
	<>
		<span className='screen-title'>🙋🏻‍♀️ About me</span>
		<Markdown options={{ overrides }}>{AboutContent}</Markdown>
	</>
)