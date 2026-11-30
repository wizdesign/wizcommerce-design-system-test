import { ATOMS } from "./demos";
import { AtomSection } from "./layout";

export function Atoms() {
  return (
    <>
      {ATOMS.map(({ name, figmaId, Demo }) => (
        <AtomSection key={name} name={name} figmaId={figmaId}>
          <Demo />
        </AtomSection>
      ))}
    </>
  );
}
