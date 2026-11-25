import Accordion from "./components/Accordion/Accordion";

function App() {
  return (
    <main>
      <section>
        <h1>Why work with us?</h1>

        <Accordion className="accordion">
          <Accordion.Item className="accordion-item">
            <Accordion.Title id="item1" className="accordion-item-title">
              We got 20 years of experience
            </Accordion.Title>
            <Accordion.Content id="item1" className="accordion-item-content">
              <article>
                <p>You can't go wrong with us.</p>
                <p>
                  We are in the bussiness of planning highy individualized
                  vacation trips for more than 20 years
                </p>
              </article>
            </Accordion.Content>
          </Accordion.Item>
          <Accordion.Item className="accordion-item">
            <Accordion.Title id="item2" className="accordion-item-title">
              We're working with local guides
            </Accordion.Title>
            <Accordion.Content id="item2" className="accordion-item-content">
              <article>
                <p>We are not doing this alone from our office.</p>
                <p>
                  Instead, we are working with local guides to ensure a safe a
                  pleasant vacation.
                </p>
              </article>
            </Accordion.Content>
          </Accordion.Item>
        </Accordion>
      </section>
    </main>
  );
}

export default App;
