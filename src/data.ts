import { sources as baseSources } from './archive/sources.ts';
import { people as basePeople, collateralIds as baseCollateralIds } from './archive/people.ts';
import { relationships as baseRelationships, unions as baseUnions } from './archive/relationships.ts';
import { findings } from './archive/findings.ts';
import { applyFindings } from './archive/intake.ts';

const registry=applyFindings({people:basePeople,sources:baseSources,relationships:baseRelationships,unions:baseUnions},findings);
export const {people,sources,unions,relationships}=registry;
export const collateralIds=baseCollateralIds;
export const directPeople=people.filter(p=>!collateralIds.has(p.id));
export const collateralPeople=people.filter(p=>collateralIds.has(p.id));
export const directRelationships=relationships.filter(r=>!collateralIds.has(r.parent)&&!collateralIds.has(r.child));
export const collateralRelationships=relationships.filter(r=>collateralIds.has(r.parent)||collateralIds.has(r.child));
export { research } from './archive/research.ts';
