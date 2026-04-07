const path = require('path');

module.exports = {
  mode: 'development',
  entry: './task1/src/index.js', 
  output: {
    filename: 'main.js',
    path: path.resolve(__dirname, 'dist'),
  },
  devServer: {
    static: {
      directory: path.resolve(__dirname, 'dist'), 
    },
    compress: true,
    port: 8081,
    open: true, 
    hot: true,  
  },
  module: {
    rules: [
      {
        test: /\.scss$/i,
        use: [
          "style-loader",
          "css-loader",
          "sass-loader",
        ],
      },
    ],
  },
};