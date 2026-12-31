import { site } from "@/content/site";

/** One board, two lists. No entrance animation: prices are there at once. */
export function Prices() {
  return (
    <section id="prices" aria-label="Prices" className="prices">
      {site.prices.map((list) => (
        <div key={list.title} className="prices__list">
          <h2 className="t-h2 text-paper">{list.title}</h2>
          <dl>
            {list.items.map((item) => (
              <div key={item.name} className="prices__row">
                <dt>
                  {item.name}
                  {item.hint ? <span className="annot">{item.hint}</span> : null}
                </dt>
                <dd>
                  {item.from ? <span className="annot">from</span> : null}
                  {item.price}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </section>
  );
}
