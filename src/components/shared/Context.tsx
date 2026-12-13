import { useState, createContext, useCallback, useMemo } from 'react'

type UIState = {
	isFrozen: boolean
	setIsFrozen: (v: boolean) => void
	open: Record<string, boolean>
	setOpen: (v: Record<string, boolean>) => void
	toggle: (key: string) => void
}

export const UIProvider = ({ children }: { children: React.ReactNode }) => {
	const [isFrozen, setIsFrozen] = useState(false)
	const [open, setOpen] = useState<Record<string, boolean>>({})
	const toggle = useCallback((key: string) => setOpen((o) => ({ ...o, [key]: !o[key] })), [])
	const value = useMemo<UIState>(() => ({ open, setOpen, toggle, isFrozen, setIsFrozen }), [open, toggle, isFrozen])
	return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export const UIContext = createContext<UIState | null>(null)
