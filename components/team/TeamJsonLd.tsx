import JsonLd from '@/components/seo/JsonLd';
import { TEAM_AGENTS } from '@/lib/data/teamAgents';
import { buildTeamSchema } from '@/lib/seo/teamSchema';

export default function TeamJsonLd() {
  return <JsonLd data={buildTeamSchema(TEAM_AGENTS)} />;
}