function liveWriteup(writeup: string | null): string | null {
  if (!writeup) return null
  const value = writeup.trim()
  if (!/^https?:\/\//i.test(value)) return null
  return value
}

export function WriteupChip({ writeup }: { writeup: string | null }) {
  const href = liveWriteup(writeup)

  if (!href) {
    return (
      <span className="writeup is-pending">
        Write-up
        <span className="sr-only">, not published yet</span>
      </span>
    )
  }

  return (
    <a
      className="writeup is-live"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      Write-up
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
