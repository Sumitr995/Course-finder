

export default function CourseCard({ course }) {
	return (
		<article className="rounded-xl border border-zinc-200 p-4 bg-white">
			<h3 className="text-sm font-bold">{course.title}</h3>
			<span className="mt-2 inline-flex items-center rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-1 text-xs text-zinc-700">
				{course.category}
			</span>
			<p className="mt-3 text-sm text-zinc-600 leading-relaxed">{course.description}</p>
		</article>
	)
}


