export function StatsDisplay({
    stats,
    showReadingTime
}) {
    return (
        <div bg-white>
            <p>Characters</p>
            <p>{stats.characterCount}</p>
            <p>Words</p>
            <p id="words">{stats.characterCount > 0 ? stats.wordCount : 0}</p>
            {showReadingTime && <><p>Reading Time</p>
            <p>{stats.readingTime}</p></>}
        </div>
    )
}