const { spawnSync } = require('node:child_process');
const path = require('node:path');

const scriptPath = path.resolve(__dirname, '..', 'test', 'performance.js');
const nativeRun = spawnSync('k6', ['run', scriptPath], { stdio: 'inherit' });

if (nativeRun.error && nativeRun.error.code !== 'ENOENT') {
  console.error(`Unable to start k6: ${nativeRun.error.message}`);
  process.exitCode = 1;
} else if (!nativeRun.error) {
  process.exitCode = nativeRun.status === null ? 1 : nativeRun.status;
} else {
  console.log('k6 is not on PATH; running it with Docker instead.');
  const dockerRun = spawnSync(
    'docker',
    [
      'run',
      '--rm',
      '--mount',
      `type=bind,source=${scriptPath},target=/test/performance.js,readonly`,
      '--env',
      `API_URL=${process.env.API_URL || 'http://host.docker.internal:3000/api/products'}`,
      'grafana/k6:2.4.0',
      'run',
      '/test/performance.js',
    ],
    { stdio: 'inherit' },
  );

  if (dockerRun.error) {
    console.error(`Unable to start k6 with Docker: ${dockerRun.error.message}`);
    process.exitCode = 1;
  } else {
    process.exitCode = dockerRun.status === null ? 1 : dockerRun.status;
  }
}
