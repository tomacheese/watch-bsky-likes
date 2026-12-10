import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'

// `pnpm test` runs from the repository root
const root = process.cwd()

void test('Dockerfile pnpm image tag matches packageManager in package.json', () => {
  const dockerfile = fs.readFileSync(path.join(root, 'Dockerfile'), 'utf8')
  const imageTag =
    /^FROM ghcr\.io\/pnpm\/pnpm:(\d+\.\d+\.\d+)-alpine AS pnpm$/m.exec(
      dockerfile
    )?.[1]

  const packageJson = JSON.parse(
    fs.readFileSync(path.join(root, 'package.json'), 'utf8')
  ) as { packageManager: string }
  const packageManager = /^pnpm@(\d+\.\d+\.\d+)/.exec(
    packageJson.packageManager
  )?.[1]

  assert.ok(imageTag, 'pnpm image tag not found in Dockerfile')
  assert.ok(packageManager, 'pnpm version not found in packageManager')
  assert.equal(imageTag, packageManager)
})
