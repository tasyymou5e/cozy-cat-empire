import { auth, defineMcp } from '@lovable.dev/mcp-js';
import getFarmSummary from './tools/get-farm-summary';
import listCats from './tools/list-cats';
import listMessages from './tools/list-messages';
import sendMessage from './tools/send-message';

// Direct Supabase host is required for issuer matching; Vite inlines the ref.
const projectRef = import.meta.env['VITE_SUPABASE_PROJECT_ID'] ?? 'project-ref-unset';

export default defineMcp({
  name: 'happy-cat-homestead',
  title: 'Happy Cat Homestead',
  version: '0.1.0',
  instructions:
    "Tools for a signed-in Cozy Cat Empire player: read their farm summary and cats, read their inbox, and message the team.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: 'authenticated',
  }),
  tools: [getFarmSummary, listCats, listMessages, sendMessage],
});
