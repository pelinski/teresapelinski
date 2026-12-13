import { useUI } from './Hooks'
import { useScrollHandler } from './Hooks'

type HlProps = {
	href?: string
	color?: string
	to?: string
	children?: React.ReactNode
}

export const Hl = ({ href, color = 'yellow', to, children }: HlProps) => {
	const { isFrozen } = useUI()
	const scrollHandler = useScrollHandler()
	const className = `h-${color} bounce` + (isFrozen ? ' frozen' : '')

	if (!href) return <span className={className}>{children}</span>

	return (
		<a
			href={href}
			className={className}
			onClick={
				to
					? (e) => {
							e.preventDefault()
							scrollHandler(to)
					  }
					: undefined
			}
		>
			{children}
		</a>
	)
}
