const path = require('path')

module.exports = {
  configureWebpack: {
    module: {
      rules: [
        {
          // Serve sql.js' binary as a file instead of webpack 4's built-in wasm handling
          test: /\.wasm$/,
          type: 'javascript/auto',
          loader: 'file-loader',
          options: { name: 'wasm/[name].[hash:8].[ext]' }
        }
      ]
    }
  },

  pluginOptions: {
    'style-resources-loader': {
      preProcessor: 'scss',
      patterns: [
        path.resolve(__dirname, 'src/styles/_variables.scss')
      ]
    }
  }
}
