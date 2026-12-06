import { useRef, useState, type ChangeEvent, type ReactNode } from "react";

export default function SearchableList<T>({
  items,
  itemKeyFn,
  renderItem,
}: {
  items: T[];
  itemKeyFn: (item: T) => string;
  renderItem: (item: T) => ReactNode;
}) {
  const lastChange = useRef<number | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const handleChange = (evt: ChangeEvent<HTMLInputElement>) => {
    if (lastChange.current) {
      clearTimeout(lastChange.current);
    }

    lastChange.current = setTimeout(() => {
      lastChange.current = null;
      setSearchTerm(evt.target.value);
    }, 500);
  };

  const searcheResults = items.filter((item) =>
    JSON.stringify(item).toLocaleLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="searchable-list">
      <input type="search" placeholder="Search..." onChange={handleChange} />
      <ul>
        {searcheResults.map((item) => (
          <li key={itemKeyFn(item)}>{renderItem(item)}</li>
        ))}
      </ul>
    </div>
  );
}
