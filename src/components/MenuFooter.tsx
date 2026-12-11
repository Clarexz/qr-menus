import type { MenuData } from "@/lib/menu";

export default function MenuFooter({ business }: { business: MenuData["business"] }) {
  const ig = business.instagram?.replace(/^@/, "");
  const tel = business.phone?.replace(/[^+\d]/g, "");
  return (
    <footer className="border-t border-sw-line bg-sw-bg-2 px-4 pb-10 pt-8 text-sm text-sw-muted">
      <div className="mx-auto flex max-w-2xl flex-col gap-6">
        <p className="font-display text-xl tracking-wide text-sw-text">
          SOLDIER <span className="text-sw-orange">WINGS</span>
        </p>

        {business.locations && business.locations.length > 0 && (
          <div>
            <h2 className="mb-2 font-condensed text-sm font-bold uppercase tracking-widest text-sw-orange">
              Sucursales
            </h2>
            <ul className="flex flex-col gap-2">
              {business.locations.map((l) => (
                <li key={l.name}>
                  <span className="font-semibold text-sw-text">{l.name}</span>
                  <br />
                  {l.address}
                </li>
              ))}
            </ul>
          </div>
        )}

        {business.hours && (
          <div>
            <h2 className="mb-2 font-condensed text-sm font-bold uppercase tracking-widest text-sw-orange">
              Horario
            </h2>
            <p>{business.hours}</p>
          </div>
        )}

        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {business.phone && tel && (
            <a href={`tel:${tel}`} className="flex min-h-[44px] items-center text-sw-text underline-offset-4 hover:text-sw-orange hover:underline">
              {business.phone}
            </a>
          )}
          {ig && (
            <a
              href={`https://instagram.com/${ig}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center text-sw-text underline-offset-4 hover:text-sw-orange hover:underline"
            >
              @{ig}
            </a>
          )}
        </div>

        <p className="text-xs text-sw-muted/70">Demo de menú digital · Ravyn Studio</p>
      </div>
    </footer>
  );
}
