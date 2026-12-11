import OdometerCounter from "@/shared/elements/OdometerCounter";
import { STATS } from "@/data/profile";

// Home 5 Section 5 - Key numbers

export default function Section5() {
  return (
    <section className="bg-neutral-50 pt-100 pb-100">
      <div className="container">
        <div className="row g-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="col-lg-3 col-6">
              <div className="pf-stat">
                <strong>
                  <OdometerCounter count={stat.count} suffix={stat.suffix} />
                </strong>
                <span>{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
