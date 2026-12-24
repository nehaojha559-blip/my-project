
import { useState } from "react";
import { Link } from "react-router-dom";

export default function MegaMenu({ title, items, onClose }) {
  const [active, setActive] = useState(0);

  return (
    <div className="absolute left-1/2 top-full z-50 mt-2 w-[95vw] max-w-[800px] -translate-x-1/2 overflow-hidden rounded-xl border border-gray-200 bg-white text-left shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-[260px_1fr]">
        <div className="bg-blue-50 p-4 md:p-5">
          <h3 className="mb-4 px-3 text-sm font-bold uppercase text-blue-950">
            {title}
          </h3>

          {items.map((item, index) => (
            <button
              key={item.name}
              onMouseEnter={() => setActive(index)}
              onClick={() => setActive(index)}
              className={`mb-2 flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm font-semibold ${
                active === index
                  ? "bg-blue-700 text-white"
                  : "text-slate-800 hover:bg-blue-100"
              }`}
            >
              {item.name}
              <span>&gt;</span>
            </button>
          ))}
        </div>

        <div className="p-5 md:p-6">
          <h2 className="mb-5 text-2xl font-bold text-blue-950">
            {items[active].name}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {items[active].options.map((option) => {
              const slug = option.toLowerCase().trim().replace(/\s+/g, "-");

              return (
                <Link
                  key={option}
                  to={`/${title.toLowerCase().replace(/\s+/g, "-")}/${slug}`}
                  onClick={onClose}
                  className="rounded-xl border border-blue-100 p-4 font-medium text-slate-800 no-underline shadow-sm transition hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-50 hover:shadow-lg"
                >
                  {option}
                  <span className="mt-2 block text-sm text-blue-700">
                    Explore Details →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
