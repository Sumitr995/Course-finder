
export default function SearchBar({ value, onChange, placeholder = 'Search...' }) {
	return (
		<input
			className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-300"
			type="search"
			value={value}
			onChange={(e) => onChange(e.target.value)}
			placeholder={placeholder}
			aria-label="Search courses"
		/>
	)
}


