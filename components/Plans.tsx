import { comparison, packages } from "@/data/packages";
import { QuoteLink } from "./links";

function Value({ value }: { value: string | boolean }) {
  if (typeof value === "string") return value;
  if (!value) {
    return (
      <>
        <span aria-hidden="true">–</span>
        <span className="sr">Not included</span>
      </>
    );
  }
  return (
    <>
      <svg className="tick" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4.5 13.5 9.5 19 19.5 4.5" />
      </svg>
      <span className="sr">Included</span>
    </>
  );
}

/** The packages side by side, and the custom quote bar. `heading` is left out on the Pricing page. */
export function Plans({ heading = true }: { heading?: boolean }) {
  return (
    <section className={heading ? "price" : "price lift"} id="packages">
      <div className="w">
        <div className="packs">
          {heading && (
            <div className="top2">
              <h2>Website design packages</h2>
              <p>Choose the plan that fits your business</p>
            </div>
          )}
          <table>
            <caption className="sr">
              What the Basic, Standard and Premium packages include
            </caption>
            <thead>
              <tr>
                <th scope="col">Features</th>
                {packages.map((plan) => (
                  <th
                    scope="col"
                    key={plan.name}
                    className={plan.popular ? "mid" : undefined}
                  >
                    {plan.popular && (
                      <span className="popular">Most popular</span>
                    )}
                    <span className="name">{plan.name}</span>
                    <span className="amt">{plan.price}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((value, index) => (
                    <td
                      key={packages[index].name}
                      className={packages[index].popular ? "mid" : undefined}
                    >
                      <Value value={value} />
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="choose">
                <td />
                {packages.map((plan) => (
                  <td
                    key={plan.name}
                    className={plan.popular ? "mid" : undefined}
                  >
                    <QuoteLink
                      className={plan.popular ? "btn" : "btn line"}
                      package={plan.name}
                    >
                      <span>Choose {plan.name}</span>
                    </QuoteLink>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <div className="big">
          <div>
            <h3>Need more than 25 pages, or something custom?</h3>
            <p>
              Larger companies, bigger stores and special features get their own
              quote.
            </p>
          </div>
          <QuoteLink className="btn line" note="I need a custom quote. ">
            Request a custom quote
          </QuoteLink>
        </div>
      </div>
    </section>
  );
}
