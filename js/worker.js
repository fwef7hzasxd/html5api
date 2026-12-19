
function countPrimes(n) {
  const sieve = new Uint8Array(n + 1);
  let count = 0;
  for (let i = 2; i <= n; i++) {
    if (!sieve[i]) {
      count++;
      for (let j = i * i; j <= n; j += i) {
        sieve[j] = 1;
      }
    }
  }
  return count;
}

self.onmessage = (event) => {
  const { n } = event.data || {};
  try {
    if (!Number.isInteger(n) || n < 1 || n > 20000000) {
      throw new Error('N должен быть целым от 1 до 20 000 000');
    }
    const started = performance.now();
    const count = countPrimes(n);
    self.postMessage({ ok: true, count, time: performance.now() - started, n });
  } catch (error) {
    self.postMessage({ ok: false, error: error.message });
  }
};