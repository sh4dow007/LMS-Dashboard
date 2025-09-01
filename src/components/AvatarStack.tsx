const COLORS = ['bg-indigo-500','bg-pink-500','bg-emerald-500','bg-amber-500','bg-blue-500','bg-fuchsia-500']
function initials(name: string) {
  return name.split(' ').map(p => p[0]).slice(0,2).join('').toUpperCase()
}

export default function AvatarStack({ names }: { names: string[] }) {
  return (
    <div className="flex -space-x-2">
      {names.slice(0,6).map((n, i) => (
        <div key={i} className={`w-7 h-7 rounded-full ring-2 ring-white text-white text-[10px] grid place-items-center ${COLORS[i%COLORS.length]}`} title={n}>
          {initials(n)}
        </div>
      ))}
    </div>
  )
}
