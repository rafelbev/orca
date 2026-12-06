const HERMES_PROFILE_FLAGS = new Set(['-p', '--profile'])

/**
 * Forwards only the profile flag from the user's `agentDefaultArgs`.
 *
 * Hermes pre-scans -p/--profile across argv (scan_profile_flag) and overrides
 * HERMES_HOME with the resolved profile, so it wins over the account binding's
 * ambient HERMES_HOME pin. Every other token is dropped: the `acp` subcommand
 * rejects it and Orca adds no bypass flags (see HERMES_LAUNCH_SPEC).
 */
export function resolveHermesUserLaunchArgs(tokens: readonly string[]): string[] {
  const forwarded: string[] = []
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i]
    if (token.startsWith('--profile=')) {
      forwarded.push(token)
      continue
    }
    if (HERMES_PROFILE_FLAGS.has(token)) {
      const value = tokens[i + 1]
      if (value !== undefined && !value.startsWith('-')) {
        forwarded.push(token, value)
        i++
      }
    }
  }
  return forwarded
}
