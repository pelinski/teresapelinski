import React, { type JSX } from 'react'
import { useLocation } from 'react-router-dom'
import { useScrollHandler } from './Hooks'

export const Screen: React.FC<{ id: string; children: string | JSX.Element | JSX.Element[] }> = ({ id, children }): JSX.Element => {
	const location = useLocation()
	const scrollHandler = useScrollHandler()
	return (
		<>
			<div className='screen' id={id}>
				<a className={'nav-mobile go-home'} onClick={() => scrollHandler('title')}>
					{location.pathname !== '/' && <span>{'<--'}</span>} teresa-pelinski {location.pathname !== '/' && <span>{'<--'}</span>}
				</a>
				<div className='content'>{children}</div>
			</div>
		</>
	)
}
