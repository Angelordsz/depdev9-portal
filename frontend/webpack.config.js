const path = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const Dotenv = require('dotenv-webpack');

module.exports = (env, argv) => {
  const isProduction = argv.mode === 'production';

  // Served from the domain root locally, but from /<repo>/ on GitHub Pages.
  // PUBLIC_PATH is set by the deploy workflow and must keep its trailing
  // slash: webpack joins asset URLs onto it verbatim.
  const publicPath = process.env.PUBLIC_PATH || '/';

  return {
    entry: path.resolve(__dirname, 'src/main.jsx'),

    output: {
      path: path.resolve(__dirname, 'dist'),
      // Content hashes let the browser cache aggressively between releases.
      filename: isProduction
        ? 'assets/js/[name].[contenthash:8].js'
        : 'assets/js/[name].js',
      chunkFilename: isProduction
        ? 'assets/js/[name].[contenthash:8].chunk.js'
        : 'assets/js/[name].chunk.js',
      assetModuleFilename: 'assets/media/[name].[hash:8][ext]',
      publicPath,
      clean: true,
    },

    resolve: {
      extensions: ['.js', '.jsx'],
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },

    module: {
      rules: [
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: 'babel-loader',
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader'],
        },
        {
          test: /\.(png|jpe?g|gif|svg|webp|ico)$/i,
          type: 'asset/resource',
        },
        {
          test: /\.(woff2?|eot|ttf|otf)$/i,
          type: 'asset/resource',
          generator: { filename: 'assets/fonts/[name].[hash:8][ext]' },
        },
      ],
    },

    plugins: [
      new HtmlWebpackPlugin({
        template: path.resolve(__dirname, 'public/index.html'),
        favicon: path.resolve(__dirname, 'public/favicon.png'),
        minify: isProduction && {
          collapseWhitespace: true,
          removeComments: true,
          keepClosingSlash: true,
        },
      }),
      // GitHub Pages has no history fallback: it serves 404.html for any
      // path without a matching file. Emitting the app shell under that
      // name makes a deep link such as /announcements/2025-11-004 render
      // the route instead of GitHub's own 404 page.
      new HtmlWebpackPlugin({
        filename: '404.html',
        template: path.resolve(__dirname, 'public/index.html'),
        favicon: path.resolve(__dirname, 'public/favicon.png'),
        minify: isProduction && {
          collapseWhitespace: true,
          removeComments: true,
          keepClosingSlash: true,
        },
      }),
      // The router needs the same prefix webpack uses for assets.
      new webpack.DefinePlugin({
        __PUBLIC_PATH__: JSON.stringify(publicPath),
      }),
      // Exposes API_URL from .env as process.env.API_URL. Safe when .env is
      // absent so a fresh clone still builds.
      new Dotenv({ systemvars: true, silent: true }),
    ],

    optimization: {
      splitChunks: { chunks: 'all' },
      runtimeChunk: 'single',
    },

    devServer: {
      port: 3000,
      open: true,
      hot: true,
      // Required so deep links such as /announcements/2025-11-004 resolve
      // to index.html instead of a dev-server 404.
      historyApiFallback: true,
      static: { directory: path.resolve(__dirname, 'public') },
    },

    devtool: isProduction ? 'source-map' : 'eval-cheap-module-source-map',

    // Webpack measures these uncompressed. React, React DOM and React Router
    // are ~420 KB raw but ~110 KB gzipped, which is what the browser
    // actually downloads. The budget is set against measured raw size so it
    // still catches a real regression rather than being switched off.
    performance: {
      hints: isProduction ? 'warning' : false,
      maxAssetSize: 300000,
      maxEntrypointSize: 500000,
    },
  };
};
