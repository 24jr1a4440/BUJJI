import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file for the current mode
  const env = loadEnv(mode, process.cwd(), '');
  const tlsKeyPath = path.resolve(__dirname, './certs/localhost-key.pem');
  const tlsCertPath = path.resolve(__dirname, './certs/localhost.pem');
  const hasLocalTls = fs.existsSync(tlsKeyPath) && fs.existsSync(tlsCertPath);

  return {
    root: __dirname,
    plugins: [react()],
    server: {
      // Use host: true to expose the server on your network
      host: true,
      https: hasLocalTls
        ? {
            key: fs.readFileSync(tlsKeyPath),
            cert: fs.readFileSync(tlsCertPath),
          }
        : undefined,
      proxy: {
        // Proxy standard REST/HTTP API requests (used by axios)
        '/api': {
          target: `http://localhost:${env.HTTP_BACKEND_PORT || 5000}`,
          changeOrigin: true,
        },
        // Proxy gRPC-Web requests to the gRPC backend server
        '/grpc': {
          target: `http://localhost:${env.GRPC_BACKEND_PORT || 5002}`,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/grpc/, ''),
        },
        // Proxy WebSocket connections
        '/socket.io': {
          target: `ws://localhost:${env.WS_BACKEND_PORT || 5003}`,
          ws: true,
        }
      },
    },
  }
})
