import { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { type Outputs } from '../outputs/items'
import { UIContext } from './Context'

export const useScrollHandler = () => {
	const navigate = useNavigate()
	return (scrollTo: string): void => {
		navigate(`/${scrollTo === 'title' ? '' : scrollTo}`, { replace: true })
		document.getElementById(scrollTo)?.scrollIntoView({ behavior: 'smooth', block: 'end' })
	}
}

export const useOutputs = <K extends keyof Outputs>(keys: readonly K[]) => {
	const [data, setData] = useState<Partial<Pick<Outputs, K>>>({})
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<Error | null>(null)

	useEffect(() => {
		const ctrl = new AbortController()
		fetch('/content/items/cv.json', { signal: ctrl.signal })
			.then((res) => {
				if (!res.ok) throw new Error(`HTTP ${res.status}`)
				return res.json()
			})
			.then((json: Partial<Outputs>) => {
				const picked = {} as Partial<Pick<Outputs, K>>
				for (const k of keys) if (json[k] !== undefined) picked[k] = json[k]
				setData(picked)
			})
			.catch((e) => {
				if (e.name !== 'AbortError') setError(e)
			})
			.finally(() => setLoading(false))
		return () => ctrl.abort()
	}, [keys.join(',')])

	return { ...data, loading, error }
}

export const useUI = () => {
	const ctx = useContext(UIContext)
	if (!ctx) throw new Error('useUI must be used inside <UIProvider>')
	return ctx
}
