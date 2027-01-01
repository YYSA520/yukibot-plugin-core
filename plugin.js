/** YukiBot 基础插件：/id 会话信息卡片 */

function mentionOf(ctx) {
  return `<qqbot-at-user id="${ctx.userId}" />`
}

function block(title, lines) {
  return `∣ **${title}**\n${lines.join('\n')}`
}

export default {
  commands: {
    id: (ctx) => {
      const sections = [block('用户信息', [`OpenID : ${ctx.userId}`])]
      if (ctx.scene === 'group') {
        sections.push(block('当前群聊', [`OpenID : ${ctx.targetId}`]))
      } else {
        sections.push(block('当前场景', ['私聊']))
      }
      return `${mentionOf(ctx)}\n\n***\n\n${sections.join('\n\n***\n\n')}`
    },
  },
}
