import Accordion from "./components/Accordion/Accordion";
import Place from "./components/SearchableList/Place";
import SearchableList from "./components/SearchableList/SearchableList";
import { PLACES, type Item } from "./constants/places";

function App() {
  return (
    <main>
      <section>
        <h1>Why work with us?</h1>

        <Accordion className="accordion">
          <Accordion.Item id="item1" className="accordion-item">
            <Accordion.Title className="accordion-item-title">
              We got 20 years of experience
            </Accordion.Title>
            <Accordion.Content className="accordion-item-content">
              <article>
                <p>You can't go wrong with us.</p>
                <p>
                  We are in the bussiness of planning highy individualized
                  vacation trips for more than 20 years
                </p>
              </article>
            </Accordion.Content>
          </Accordion.Item>
          <Accordion.Item id="item2" className="accordion-item">
            <Accordion.Title className="accordion-item-title">
              We're working with local guides
            </Accordion.Title>
            <Accordion.Content className="accordion-item-content">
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
      <section>
        <SearchableList
          items={PLACES}
          itemKeyFn={(item: Item) => item.id}
          renderItem={(item: Item) => <Place item={item} />}
        />
        <SearchableList
          items={["item 1", "item 2"]}
          itemKeyFn={(item: string) => item}
          renderItem={(item: string) => <p>{item}</p>}
        />
      </section>
    </main>
  );
}

export default App;
