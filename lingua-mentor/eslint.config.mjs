import { FlatCompat } from '@eslint/eslintrc'
import prettier from 'eslint-config-prettier'
import { dirname } from 'path'
import { fileURLToPath } from 'url'

// ⬅️ tambahkan ini

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({
  baseDirectory: __dirname,
})

/**
 * Penjelasan singkat:
 * - compat.extends("next/core-web-vitals", "next/typescript") = bawa preset Next.js + TypeScript.
 * - prettier = matikan rules ESLint yang bentrok dengan Prettier (biar formatting cuma diatur Prettier).
 * - ignores = folder/file yang tidak perlu dilint.
 */
const eslintConfig = [
  // 1) Abaikan direktori/berkas tertentu dari lint
  {
    ignores: ['**/node_modules/**', '.next/**', 'out/**', 'dist/**', 'build/**', 'coverage/**'],
  },

  // 2) Preset Next.js + TypeScript
  ...compat.extends('next/core-web-vitals', 'next/typescript'),

  // 3) Sinkron dengan Prettier (HARUS diletakkan PALING AKHIR)
  prettier,
]

export default eslintConfig
