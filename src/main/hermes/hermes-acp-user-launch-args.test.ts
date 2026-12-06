import { describe, expect, it } from 'vitest'
import { resolveHermesUserLaunchArgs } from './hermes-acp-user-launch-args'
import { HERMES_LAUNCH_SPEC } from './hermes-acp-launch-spec'

describe('resolveHermesUserLaunchArgs', () => {
  it('forwards a short -p flag with its value', () => {
    expect(resolveHermesUserLaunchArgs(['-p', 'work'])).toEqual(['-p', 'work'])
  })

  it('forwards a long --profile flag with its value', () => {
    expect(resolveHermesUserLaunchArgs(['--profile', 'work'])).toEqual(['--profile', 'work'])
  })

  it('forwards --profile=value syntax', () => {
    expect(resolveHermesUserLaunchArgs(['--profile=work'])).toEqual(['--profile=work'])
  })

  it('drops a -p flag with no following value', () => {
    expect(resolveHermesUserLaunchArgs(['-p'])).toEqual([])
  })

  it('drops a -p flag whose next token looks like another flag', () => {
    expect(resolveHermesUserLaunchArgs(['-p', '-y'])).toEqual([])
  })

  it('ignores non-profile tokens (yolo, model, positional)', () => {
    expect(resolveHermesUserLaunchArgs(['--yolo', '--model', 'gpt-4', 'chat'])).toEqual([])
  })

  it('keeps the profile flag while dropping everything around it', () => {
    expect(resolveHermesUserLaunchArgs(['--yolo', '-p', 'work', '--model', 'gpt-4'])).toEqual([
      '-p',
      'work'
    ])
  })

  it('returns empty for no tokens', () => {
    expect(resolveHermesUserLaunchArgs([])).toEqual([])
  })
})

describe('HERMES_LAUNCH_SPEC user-launch forwarding', () => {
  it('wires userLaunchArgs so an Arguments-field profile reaches hermes', () => {
    expect(HERMES_LAUNCH_SPEC.userLaunchArgs).toBeDefined()
    expect(HERMES_LAUNCH_SPEC.userLaunchArgs?.(['-p', 'linus'], {}, '/tmp')).toEqual([
      '-p',
      'linus'
    ])
  })

  it('still drops non-profile tokens through the spec', () => {
    expect(HERMES_LAUNCH_SPEC.userLaunchArgs?.(['--yolo', 'chat'], {}, '/tmp')).toEqual([])
  })
})
