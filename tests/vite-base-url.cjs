module.exports = function viteBaseUrl({ types }) {
  return {
    visitor: {
      MemberExpression(path) {
        const { object, property } = path.node
        const baseUrl = types.isIdentifier(property, { name: 'BASE_URL' })
        const viteEnvironment = types.isMemberExpression(object)
          && types.isIdentifier(object.property, { name: 'env' })
          && types.isMetaProperty(object.object)
          && types.isIdentifier(object.object.meta, { name: 'import' })
          && types.isIdentifier(object.object.property, { name: 'meta' })

        if (baseUrl && viteEnvironment) {
          // Jest runs outside Vite. Match the production build's relative base.
          path.replaceWith(types.stringLiteral('./'))
        }
      },
    },
  }
}
