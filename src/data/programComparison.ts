import { programProfiles } from './programProfiles';
import { margondaPrograms } from './programs';

const programIds = ['informatika', 'sistem-informasi', 'rekayasa-perangkat-lunak', 'teknologi-informasi'];

export const comparisonPath = '/program-studi/bandingkan';

export const comparisonPrograms = programIds.map(id => {
  const program = margondaPrograms.programs.find(item => item.id === id);
  const profile = programProfiles.find(item => item.id === id);
  if (!program || !profile) throw new Error(`Missing comparison data for ${id}`);

  return { program, profile };
});
