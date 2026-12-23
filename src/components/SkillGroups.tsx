import { skills } from "../data/profile";
import { Tags } from "./ui";

export function SkillGroups() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map(([group, items]) => <div key={group}><h3 className="mb-3 text-lg font-semibold">{group}</h3><Tags items={items} /></div>)}
    </div>
  );
}
