import React, { type JSX } from 'react'
import { useLocation } from 'react-router-dom'
import { useUI, useScrollHandler } from './Hooks'

export const Nav: React.FC<{ className: string }> = ({ className }) => {
	const isMobile = className === 'nav-mobile'
	const { isFrozen, setIsFrozen } = useUI()
	const scrollHandler = useScrollHandler()
	return (
		<nav className={className}>
			<div className={'nav-tree-container'}>
				<NavTree txt={!isMobile ? <span className='title clickable'>teresa-pelinski</span> : 'index'} to={'title'}>
					<NavTree prompt={'|'} />
					<NavTree txt={'🙋🏻‍♀️about'} to={'about'} prompt={'+'} />
					<NavTree prompt={'|'} />
					<NavTree txt={'🗞️now/news'} to={'now'} prompt={'+'} />
					<NavTree prompt={'|'} />
					<NavTree txt={'📚research'} to={'research'} prompt={'+'}></NavTree>
					<NavTree prompt={'|'} />
					<NavTree txt={'👩🏻‍🏫teaching'} to={'teaching'} prompt={'+'}></NavTree>
					<NavTree prompt={'|'} />
					<NavTree txt={'💼cv'} href={'/documents/pelinski-cv.pdf'} prompt={'+'}></NavTree>
					<NavTree prompt={'|'} />
					<NavTree txt={'🔊projects'} to={'projects'} prompt={'+'} />
					<NavTree prompt={'|'} />
					<NavTree txt={'📝blog'} to={'blog'} prompt={'+'} />
					<NavTree prompt={'|'} />
					<NavTree prompt={'v'} />
				</NavTree>
			</div>
			<span className={`bottom `}>
				<a className={'clickable bounce' + (isFrozen ? ' frozen' : '')} onClick={() => setIsFrozen(!isFrozen)}>
					{isFrozen ? 'unfreeze🔥' : 'freeze❄️🥶'}
				</a>
				<br />
				<div className='links'>
					<a
						className='h-blue'
						onClick={() => {
							scrollHandler('blog')
							setTimeout(() => scrollHandler('title'), 1000)
						}}
					>
						my website
					</a>

					<a className='h-blue' href='https://bsky.app/profile/tpelinski.bsky.social'>
						bluesky
					</a>

					<a className='h-blue' href='https://github.com/pelinski'>
						github
					</a>
				</div>
				<span>hi@teresapelinski.com</span>
				<br />
				<span>last updated: 2026-12-14</span>
				<br />
				<span>
					coded and self-hosted by me and my raspberry pi (
					<a className='source' href='https://github.com/pelinski/teresapelinski'>
						source
					</a>
					)
				</span>
			</span>
		</nav>
	)
}

const NavTree: React.FC<{
	txt?: string | JSX.Element
	children?: JSX.Element[] | JSX.Element
	prompt?: string | JSX.Element
	className?: string
	to?: string
	href?: string
}> = ({ txt = '', to = '', prompt = '', href, children, className }): JSX.Element => {
	const location = useLocation()
	prompt = location.pathname !== '/' && location.pathname === `/${to}` ? 'o' : prompt

	const scrollHandler = useScrollHandler()
	return (
		<>
			<span>
				{prompt}
				{prompt && <>&nbsp;</>}
				{txt &&
					(href ? (
						<a href={href} target='_blank' rel='noopener noreferrer'>
							{txt}
						</a>
					) : (
						<a onClick={() => scrollHandler(to)}>{txt}</a>
					))}
			</span>
			{children &&
				React.Children.map(
					children,
					(
						leave,
						index // works for both one children and an array of children
					) => (
						<>
							<div className={`leave ${className}`} key={index}>
								{leave}
							</div>
						</>
					)
				)}
		</>
	)
}
