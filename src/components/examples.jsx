import Section from "../section";

export default function Examples({ ...props }) {
  return (
    <Section title="Examples" {...props}>
      <menu>
        <button>Components</button>
        <button>JSX</button>
        <button>Props</button>
        <button>State</button>
      </menu>

      <p>Select a topic to view details.</p>
    </Section>
  );
}