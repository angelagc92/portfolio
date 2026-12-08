
import Link from "next/link";
import ValuesConstellation from "@/components/ValuesConstellation";
import Habits from "@/components/Habits";

export default function UniversePage() {
  return (
    <main className="universe-page">
      <div className="universe-container">

        <Link href="/#about" className="back-link">
          ← Back to portfolio
        </Link>

        <header className="universe-header">
          <h1>My Universe</h1>
        </header>

        <section id="constellation" className="universe-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">PERSONAL PARADIGM</span>

              <h2>
                <span className="text-gradient">The Constellation</span>
              </h2>
            </div>

            <p className="section-intro">
              The internal map I use to navigate the external world.
            </p>
          </div>

          <ValuesConstellation />
        </section>

        <section id="orbit" className="universe-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">7HHEP</span>

              <h2>
                <span className="text-gradient">The Orbit</span>
              </h2>
            </div>

            <p className="section-intro">
              The everyday practices that help me stay on course.
            </p>
          </div>


          <Habits />        
          </section>

      </div>
    </main>
  );
}
