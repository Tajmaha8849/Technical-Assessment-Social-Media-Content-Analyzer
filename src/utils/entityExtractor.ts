import nlp from 'compromise';
import { EntityResult } from '../types/analysis';

export function extractEntities(text: string): EntityResult {
  const doc = nlp(text);

  const people = doc.people().out('array') as string[];
  const organizations = doc.organizations().out('array') as string[];
  const places = doc.places().out('array') as string[];

  return {
    people: [...new Set(people)].slice(0, 10),
    organizations: [...new Set(organizations)].slice(0, 10),
    places: [...new Set(places)].slice(0, 10),
  };
}
