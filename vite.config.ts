import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  // 세 번째 인자 ''는 VITE_ 접두사가 없는 변수도 읽는다. 이 값은 Node(설정 파일)에서만 사용한다.
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    server: {
      // 브라우저는 /api/kakao 로 요청하고, 인증 헤더는 프록시가 붙인다.
      // `vite preview`도 이 설정을 그대로 사용한다.
      proxy: {
        '/api/kakao': {
          target: 'https://dapi.kakao.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/kakao/, ''),
          headers: { Authorization: `KakaoAK ${env.KAKAO_REST_API_KEY ?? ''}` },
        },
      },
    },
  }
})
