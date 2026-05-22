export type ContentEntry = {
  type: "paragraph" | "heading" | "unordered-list-item"
  text: string
}

export function IssueDescriptionDisplay({
  entries,
}: {
  entries: ContentEntry[]
}) {
  const fullList: Array<ContentEntry | ContentEntry[]> = []
  let i = 0

  while (i < entries.length) {
    if (entries[i].type === "unordered-list-item") {
      const listItems: ContentEntry[] = []
      while (i < entries.length && entries[i].type === "unordered-list-item") {
        listItems.push(entries[i])
        i++
      }
      fullList.push(listItems)
    } else {
      fullList.push(entries[i])
      i++
    }
  }

  return (
    <div className="space-y-3">
      {fullList.map((entry, index) => {
        if (Array.isArray(entry)) {
          return (
            <ul key={index} className="list-disc space-y-1 pl-6">
              {entry.map((listItem, listIndex) => (
                <li
                  key={listIndex}
                  className="font-mono text-sm text-text-black"
                >
                  {listItem.text}
                </li>
              ))}
            </ul>
          )
        }

        if (entry.type === "heading") {
          return (
            <h4 key={index} className="font-bold text-text-black">
              {entry.text}
            </h4>
          )
        }

        return (
          <p key={index} className="leading-relaxed text-text-black">
            {entry.text}
          </p>
        )
      })}
    </div>
  )
}
