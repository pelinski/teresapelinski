export type Project = {
	id?: string
	title?: string
	filters?: string[]
	shortDescription?: string
	description: string
	shownAt: { venue: string; url: string; date: string }[]
	date: string
	links?: Link[]
	image?: string
	videos?: string[]
}
export type Gig = { id: string; description: string; date: string; venue: string; links?: Link[] }

export type Dissemination = { id: string; description: string; date: string; url?: string }

export type Outputs = {
	Papers?: Record<string, string[]>
	Talks?: string[]
	Workshops?: string[]
	Dissemination?: Dissemination[]
	Projects?: Project[]
	Gigs?: Gig[]
	Teaching?: Course[]
}

export type Course = { id: string; date: string; module: string; program: string; institution: string; role: string }

export type Link = { linkName: string; url: string }
