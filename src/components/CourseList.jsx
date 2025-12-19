

import CourseCard from './CourseCard.jsx'

export default function CourseList({ courses }) {
	if (!courses?.length) {
		return <p className="mt-3 text-sm text-zinc-600">No courses match your search.</p>
	}

	return (
		<div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
			{courses.map((course) => (
				<CourseCard key={course.id} course={course} />
			))}
		</div>
	)
}


