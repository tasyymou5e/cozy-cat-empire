import { defineTool, ToolError } from '@lovable.dev/mcp-js';
import { z } from 'zod';
import { supabaseForUser } from '../supabase';

export default defineTool({
  name: 'list_messages',
  title: 'List inbox messages',
  description: "Read the signed-in player's inbox conversation with the Cozy Cat Empire team.",
  inputSchema: {
    limit: z.number().int().min(1).max(100).default(20).describe('Maximum messages to return (newest first).'),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ limit }, ctx) => {
    if (!ctx.isAuthenticated()) throw new ToolError('Not authenticated');
    const supabase = supabaseForUser(ctx);
    const { data, error } = await supabase
      .from('player_messages')
      .select('id, body, direction, created_at, read_by_player, attachment_name')
      .eq('player_id', ctx.getUserId()!)
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error) throw new ToolError(error.message);
    const messages = (data ?? []).map((m) => ({
      id: m.id,
      body: m.body,
      direction: m.direction,
      createdAt: m.created_at,
      read: m.read_by_player,
      attachmentName: m.attachment_name,
    }));
    const text = messages.length
      ? messages.map((m) => `[${m.createdAt}] ${m.direction}: ${m.body}`).join('\n')
      : 'No messages yet.';
    return { content: [{ type: 'text' as const, text }], structuredContent: { messages } };
  },
});
