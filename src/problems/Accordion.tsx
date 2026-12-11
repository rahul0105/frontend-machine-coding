import { useState } from "react";

export type AccordionItem = {
  id: string;
  title: string;
  content: string;
};

type AccordionProps = {
  items: AccordionItem[];
};

export function Accordion({ items }: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>([]);
  const [allowMultiple, setAllowMultiple] = useState<boolean>(false);

  function handleToggleId(id: string) {
    if (!allowMultiple) {
      setOpenIds((prevIds) => (prevIds[0] === id ? [] : [id]));
    } else {
      setOpenIds((prevIds) => {
        if (prevIds.includes(id)) {
          return prevIds.filter((prevId) => prevId !== id);
        } else {
          return [...prevIds, id];
        }
      });
    }
  }

  if (items.length === 0) {
    return (
      <p className="rounded-md border border-gray-200 p-4 text-sm text-gray-500">
        No items
      </p>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between mb-4 bg-gray-50 p-4 rounded-md">
        <label htmlFor="toggle" className="text-sm font-medium text-gray-700">
          Allow multiple open
        </label>
        <input
          id="toggle"
          type="checkbox"
          checked={allowMultiple}
          onChange={(e) => {
            const next = e.target.checked;
            setAllowMultiple(next);
            if (!next) {
              setOpenIds((prev) => prev.slice(-1));
            }
          }}
          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
      </div>
      <div className="mx-auto mt-10 max-w-md divide-y divide-gray-200 rounded-xl border border-gray-200">
        {items.map((item) => {
          const isOpen = openIds.includes(item.id);

          return (
            <div key={item.id}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`accordion-content-${item.id}`}
                  onClick={() => handleToggleId(item.id)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left font-medium text-gray-900 hover:bg-gray-50 focus:outline-none
                            focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
                >
                  <span>{item.title}</span>
                  <span
                    aria-hidden="true"
                    className={`ml-2 inline-block text-xs text-gray-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  >
                    ▼
                  </span>
                </button>
              </h3>
              <div
                id={`accordion-content-${item.id}`}
                hidden={!isOpen}
                className="px-4 pb-4 pt-1 text-sm text-gray-600"
              >
                {item.content}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
