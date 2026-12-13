import { type Course } from '../outputs/items'
import { Hl } from '../shared/Hl'
import { useOutputs } from '../shared/Hooks'

export const TeachingItem: React.FC<Course> = ({ id, date, module, program, institution }) => (
	<>
		<li key={id}>
			{'>>'} {module}, {program}, {institution} ({date})
		</li>
		<br />
	</>
)
export const Teaching: React.FC<{}> = () => {
	const { Teaching } = useOutputs(['Teaching'])

	return (
		<>
			<span className='screen-title'>📚 Teaching</span>
			<br />
			<br />
			<br />

			<Hl color='red'>As Associate Lecturer:</Hl>
			{Teaching && Teaching.filter((out) => out.role.toLowerCase().includes('associate lecturer')).map((out) => <TeachingItem key={out.id} {...(out as Course)} />)}
			<br />

			<Hl color='red'>As TA:</Hl>
			{Teaching && Teaching.filter((out) => out.role.toLowerCase().includes('teaching assistant')).map((out) => <TeachingItem key={out.id} {...(out as Course)} />)}
		</>
	)
}
