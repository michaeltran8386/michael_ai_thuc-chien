import rawSeedData from '../../docs/product/team-website-seed-data.json';
import {
  type Member,
  type Role,
  type SeedData,
  SeedDataSchema,
  type TeamInfo,
} from './schemas';

let cachedSeedData: SeedData | null = null;

/**
 * Loads and validates the team & members seed data once per process.
 */
export function getSeedData(): SeedData {
  if (!cachedSeedData) {
    cachedSeedData = SeedDataSchema.parse(rawSeedData);
  }
  return cachedSeedData;
}

/**
 * Returns team metadata from seed data.
 */
export function getTeamInfo(): TeamInfo {
  return getSeedData().team;
}

/**
 * Returns all members, optionally filtered by role (PM | BA | FE | BE).
 */
export function listMembers(role?: Role): Member[] {
  const { members } = getSeedData();
  if (!role) {
    return members;
  }
  return members.filter((member) => member.role === role);
}

/**
 * Returns a single member by id, or undefined if not found.
 */
export function findMemberById(id: string): Member | undefined {
  return getSeedData().members.find((member) => member.id === id);
}
