import { useRef, useState, useEffect } from 'react'
import { useOutputs } from '../shared/Hooks'
import { type Project } from '../outputs/items'

const isMobileEasy = () => window.innerWidth <= 812
const isMobile = isMobileEasy()

interface zIndexDic {
	[key: string]: number
}

export const Projects: React.FC<{}> = () => {
	const { Projects } = useOutputs(['Projects'])
	// const [selectedFilters, setSelectedFilters] = useState<string[]>([])
	// const [availableFilters, setAvailableFilters] = useState<string[]>([])
	const [resetPositions, setResetPositions] = useState<boolean>(false)
	const [zIndexDic, setZIndexDic] = useState<zIndexDic>({})

	return (
		<>
			<span className='screen-title-container'>
				<span className='screen-title'> 🔊 Project repository 🚧 </span>

				{/* <div className='filters'>
					{availableFilters.map((filter) => (
						<span
							key={filter}
							className={'filter-chip clickable ' + (selectedFilters.includes(filter) ? 'selected' : '')}
							onClick={() => setSelectedFilters((prev) => (prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]))}
						>
							{filter}
						</span>
					))}
				</div> */}

				<span className='filter-chip clickable h-red reset-pos' onClick={() => setResetPositions(!resetPositions)} style={{ marginLeft: '1rem' }}>
					Reset positions
				</span>
			</span>
			<div className='project-repo'>
				<div className='projects-list'>
					{Projects &&
						Object.entries(Projects).map((project) => (
							<ProjectItem key={project[1].id} {...(project[1] as Project)} resetPositions={resetPositions ?? false} zIndexProps={[zIndexDic, setZIndexDic]} />
						))}
				</div>
			</div>
			<footer>
				<img src='/gifs/under-construction/writing.gif' alt='under construction writing gif' />
			</footer>
		</>
	)
}

interface ProjectItemProps extends Project {
	resetPositions?: boolean
	zIndexProps?: [zIndexDic, React.Dispatch<React.SetStateAction<zIndexDic>>]
}

const ProjectItem: React.FC<ProjectItemProps> = ({ id, image, title, shortDescription, description, date, shownAt, links, videos, resetPositions, zIndexProps }) => {
	const projectKey = id ?? title ?? 'project'
	const [showDescription, setShowDescription] = useState<boolean>(false)
	const [isDragging, setIsDragging] = useState<boolean>(false)
	const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
	const [dragPosition, setDragPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
	const elementRef = useRef<HTMLDivElement>(null)
	const [zIndexDic, setZIndexDic] = zIndexProps ?? [{}, () => {}]

	useEffect(() => {
		setDragPosition({ x: 0, y: 0 })
		setShowDescription(false)
	}, [resetPositions])

	const getConstrainedPosition = (x: number, y: number) => {
		if (!elementRef.current) return { x, y }

		const container = elementRef.current.closest('.content')
		if (!container) return { x, y }

		const containerRect = container.getBoundingClientRect()
		const elementRect = elementRef.current.getBoundingClientRect()

		const minX = containerRect.left - elementRect.left + x
		const maxX = containerRect.right - elementRect.right + x
		const minY = containerRect.top - elementRect.top + y
		const maxY = containerRect.bottom - elementRect.bottom + y

		return {
			x: Math.min(Math.max(x, minX), maxX),
			y: Math.min(Math.max(y, minY), maxY),
		}
	}

	const startDrag = (clientX: number, clientY: number) => {
		setIsDragging(true)
		setDragStart({
			x: clientX - dragPosition.x,
			y: clientY - dragPosition.y,
		})
		return true
	}

	const handleMouseDown = (e: React.MouseEvent) => {
		if ((e.target as HTMLElement).closest('.project-caption')) return
		if (startDrag(e.clientX, e.clientY)) e.preventDefault()
	}

	const handleTouchStart = (e: React.TouchEvent) => {
		if ((e.target as HTMLElement).closest('.project-caption')) return
		const touch = e.touches[0]
		if (!touch) return
		startDrag(touch.clientX, touch.clientY)
	}

	const updatePosition = (clientX: number, clientY: number) => {
		if (!isDragging) return

		const newX = clientX - dragStart.x
		const newY = clientY - dragStart.y
		const constrained = getConstrainedPosition(newX, newY)

		setDragPosition(constrained) // Update internal state instead
		setZIndexDic({
			...zIndexDic,
			[projectKey]: Math.max(0, ...Object.values(zIndexDic).filter((value): value is number => typeof value === 'number')) + 1,
		})
	}

	useEffect(() => {
		if (!isDragging) return

		const handleMove = (e: MouseEvent) => updatePosition(e.clientX, e.clientY)
		const handleUp = () => setIsDragging(false)

		window.addEventListener('mousemove', handleMove)
		window.addEventListener('mouseup', handleUp)

		return () => {
			window.removeEventListener('mousemove', handleMove)
			window.removeEventListener('mouseup', handleUp)
		}
	}, [isDragging, dragStart, dragPosition])

	const handleTouchMove = (e: React.TouchEvent) => {
		const touch = e.touches[0]
		if (!touch) return
		updatePosition(touch.clientX, touch.clientY)
		// e.preventDefault()
	}

	const handleProjectToggle = () => {
		setShowDescription(!showDescription)
		setZIndexDic({
			...zIndexDic,
			[projectKey]: Math.max(0, ...Object.values(zIndexDic).filter((value): value is number => typeof value === 'number')) + 1,
		})
	}

	return (
		<>
			<div
				ref={elementRef}
				className={`project-draggable ${isDragging ? 'dragging' : ''} `}
				style={{
					transform: `translate(${dragPosition.x}px, ${dragPosition.y}px)`,
					zIndex: zIndexDic[projectKey],
				}}
				onMouseDown={handleMouseDown}
				onTouchStart={handleTouchStart}
				onTouchMove={handleTouchMove}
				onTouchEnd={() => setIsDragging(false)}
				key={id}
			>
				<div className='project-card'>
					{image && (isMobile || !showDescription) && (
						<div className='project-image-container'>
							<img src={image} alt={title} draggable='false' />
							<div className='sparkle-overlay' />
						</div>
					)}
					<span className={'project-caption h-yellow clickable' + (showDescription ? ' selected' : '')} onClick={handleProjectToggle}>
						{title} {shortDescription && `(${shortDescription})`}
					</span>
					{showDescription && isMobile && (
						<div className='project-description-wrapper'>
							<div className='project-content' key={id}>
								<ProjectDetails date={date} description={description} shownAt={shownAt} {...(links && { links })} {...(videos && { videos })} />
							</div>
						</div>
					)}
				</div>
			</div>
			{showDescription && !isMobile && (
				<div className='project-overlay' onClick={handleProjectToggle}>
					<div className='project-overlay-content' onClick={(e) => e.stopPropagation()}>
						<button className='close-button' onClick={handleProjectToggle}>
							×
						</button>
						<div className='project-content' key={id}>
							{image && <img src={image} alt={title} draggable='false' />}
							<div className='project-text'>
								<h3>
									{title} ({date})
								</h3>
								<ProjectDetails date={date} description={description} shownAt={shownAt} {...(links && { links })} {...(videos && { videos })} />
							</div>
						</div>
					</div>
				</div>
			)}
		</>
	)
}

const ProjectDetails: React.FC<Project> = ({ date, description, shownAt, links, videos }) => (
	<>
		{isMobile && <span>({date})</span>}
		{description && <div dangerouslySetInnerHTML={{ __html: description }} />}
		{shownAt && shownAt.length > 0 && (
			<>
				<br />

				<span className='h-blue'>Shown at:</span>
				<div className='shown-at'>
					<ul>
						{shownAt.map((event: { url: string; venue: string; date: string }, index: number) => (
							<li key={index}>
								<a href={event.url}>{event.venue}</a> ({event.date})
							</li>
						))}
					</ul>
				</div>
			</>
		)}
		{links && links.length > 0 && (
			<>
				<br />
				<span className='h-blue'>Links:</span>
				<ul>
					{links.map((link: { url: string; linkName: string }, index: number) => (
						<li key={index}>
							<a href={link.url} key={index}>
								{link.linkName}
							</a>{' '}
						</li>
					))}
				</ul>
			</>
		)}
		{videos && videos.length > 0 && (
			<>
				<br />
				<span className='h-blue'>Videos:</span>
				<br />
				{videos.map((video: string, index: number) => (
					<>
						<iframe src={video} allow='autoplay; fullscreen; picture-in-picture' allowFullScreen key={index} />
						<br />
					</>
				))}
			</>
		)}
	</>
)
