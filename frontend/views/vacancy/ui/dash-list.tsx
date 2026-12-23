/**
 * The role page's list. A neutral dash, not a check: the same list renders
 * responsibilities and requirements, and a tick would read as "you already meet
 * this".
 */
export function DashList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map(item => (
        <li key={item} className="flex gap-3 type-body text-ink-mid">
          <span aria-hidden className="text-ink-soft">
            —
          </span>
          <span className="min-w-0 break-words">{item}</span>
        </li>
      ))}
    </ul>
  );
}
