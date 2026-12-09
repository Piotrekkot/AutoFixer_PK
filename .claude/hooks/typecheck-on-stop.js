// Stop hook: po zakończeniu odpowiedzi Claude uruchamia `tsc --noEmit`,
// ale tylko gdy w repo są niezacommitowane zmiany w plikach .ts/.tsx.
// Błędy typów wracają do Claude (exit 2 + stderr), więc nie może zgłosić
// „gotowe” z czerwonym typecheckiem. Druga porażka z rzędu nie blokuje
// (stop_hook_active), żeby nie zapętlić sesji: wtedy decyzja należy do autora.
const { spawnSync } = require('child_process');

let input = '';
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
  let payload = {};
  try {
    payload = JSON.parse(input || '{}');
  } catch {
    // brak/niepoprawny JSON: zachowujemy się jak przy zwykłym stopie
  }
  if (payload.stop_hook_active) process.exit(0);

  const cwd = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const status = spawnSync('git', ['status', '--porcelain'], { cwd, encoding: 'utf8' });
  const changedTs = (status.stdout || '')
    .split('\n')
    .some((line) => /\.tsx?"?$/.test(line.trim()));
  if (!changedTs) process.exit(0);

  const tsc = spawnSync('npx', ['tsc', '--noEmit'], { cwd, encoding: 'utf8', shell: true });
  if (tsc.status !== 0) {
    process.stderr.write(
      'Typecheck (npx tsc --noEmit) nie przechodzi. Popraw błędy przed zakończeniem:\n' +
        (tsc.stdout || '') +
        (tsc.stderr || ''),
    );
    process.exit(2);
  }
  process.exit(0);
});
