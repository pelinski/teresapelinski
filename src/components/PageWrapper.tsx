import { useEffect, type JSX } from 'react'
import { useParams } from 'react-router-dom'

import { Nav } from './shared/Nav'
import { Screen } from './shared/Screen'

import { Title } from './screens/Title'
import { Research } from './screens/Research'
import { Projects } from './screens/Projects'
import { About } from './screens/About'
import { Now } from './screens/Now'
import { Blog } from './screens/Blog'
import { BlogPost } from './screens/BlogPost'
import { Teaching } from './screens/Teaching'

export const PageWrapper: React.FC<{ screen: string }> = ({ screen }): JSX.Element => {
	const { slug } = useParams()
	const isBlogPost = screen === 'blog-post' && slug

	// smooth scroll to screen when loading component
	useEffect(() => {
		if (screen != 'title' && screen !== 'blog-post') {
			document.getElementById(screen)?.scrollIntoView({ behavior: 'smooth', block: 'end' })
		}
	}, [])

	return (
		<>
			<Nav className='nav-desktop' />
			<main>
				<Screen id='title'>
					<Nav className='nav-mobile' />
					<Title />
				</Screen>
				<Screen id={'about'}>
					<About />
				</Screen>
				<Screen id={'now'}>
					<Now />
				</Screen>
				<Screen id={'research'}>
					<Research />
				</Screen>
				<Screen id={'teaching'}>
					<Teaching />
				</Screen>
				<Screen id={'projects'}>
					<Projects />
				</Screen>
				<Screen id='blog'>{isBlogPost ? <BlogPost slug={slug!} /> : <Blog />}</Screen>
			</main>
		</>
	)
}
