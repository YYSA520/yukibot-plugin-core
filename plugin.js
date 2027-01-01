export default {
  commands: {
    ping: () => 'pong！YukiBot 已在线。',
    help: (ctx) => {
      const commands = Array.isArray(ctx.commands) ? ctx.commands : []
      const lines = commands.map((c) => `/${c.name} — ${c.description || ''}${c.usage ? `（${c.usage}）` : ''}`)
      return ['YukiBot 可用指令：', ...lines].join('\n')
    },
    sid: (ctx) =>
      ctx.scene === 'group'
        ? `你的 OpenID：${ctx.userId}\n当前群：${ctx.targetId}`
        : `你的 OpenID：${ctx.userId}\n当前场景：私聊`,
  },
}
