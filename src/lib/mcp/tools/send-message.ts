import { defineTool, ToolError } from '@lovable.dev/mcp-js';
import { z } from 'zod';
import { supabaseForUser } from '../supabase';

export default defineTool({
  name: 'send_message_to_team',
  title: 'Message the team',
  description: 'Send a message from the signed-in player to the Cozy Cat Empire team inbox.',
  inputSchema: {
    body: z.string().trim().min(1).max(2000).describe('Message text.'),
  },
  annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: false },
  handler: async ({ body }, ctx) => {
    if (!ctx.isAuthenticated()) throw new ToolError('Not authenticated');
    const userId = ctx.getUserId()!;
    const supabase = supabaseForUser(ctx);
    const { data, error } = await supabase
      .from('player_messages')
      .insert({ player_id: userId, sender_id: userId, direction: 'from_player', body })
      .select('id, created_at')
      .single();
    if (error) throw new ToolError(error.message);
    return {
      content: [{ type: 'text' as const, text: 'Message sent to the team.' }],
      structuredContent: { id: data.id, createdAt: data.created_at },
    };
  },
});
