import { type FC, useState } from "react";
import { OFFERS } from "../data/products";

const OffersPanel: FC = () => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <div className="mt-4">
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex items-center gap-2 text-sm font-body font-semibold text-sage hover:opacity-80 transition-opacity"
      >
        <span>🏷</span>
        {open ? "Hide" : "View"} special offers ({OFFERS.length})
        <span className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          ▾
        </span>
      </button>

      {open && (
        <div className="mt-3 space-y-2 animate-fade-up" role="list">
          {OFFERS.map((offer) => (
            <div
              key={offer.id}
              role="listitem"
              className="flex items-start gap-3 bg-sage-light rounded-xl px-4 py-3"
            >
              <span className="text-base mt-0.5">✨</span>
              <div>
                <p className="font-body font-semibold text-sage text-sm">
                  {offer.label}
                </p>
                <p className="font-body text-stone-500 text-xs mt-0.5">
                  {offer.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OffersPanel;
