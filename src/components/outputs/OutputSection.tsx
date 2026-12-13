import { useUI } from '../shared/Hooks'

export const OutputSection: React.FC<{ id: string; label: string; children: React.ReactNode }> = ({ id, label, children }) => {
	const { isFrozen } = useUI()
	const { open, toggle } = useUI()

	return (
		<div className={'output-class bounce' + (!!open[id] ? ' expanded' : '') + (isFrozen ? ' frozen' : '')}>
			<span className={'h-yellow' + ' clickable' + (isFrozen ? ' frozen' : '')} onClick={() => toggle(id)}>
				{' '}
				{label} {!!open[id] ? '[-]' : '[+]'}{' '}
			</span>
			{!!open[id] && children}
		</div>
	)
}
