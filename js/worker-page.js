
(() => {
  const worker = new Worker('js/worker.js');
  const button = document.getElementById('btn-compute');
  const input = document.getElementById('worker-n');
  const result = document.getElementById('worker-result');
  let running = false;

  button.addEventListener('click', () => {
    const n = Number(input.value);
    if (!Number.isInteger(n) || n < 1 || n > 20000000) {
      showToast('Введите целое число от 1 до 20 000 000', true);
      return;
    }
    if (running) return;
    running = true;
    button.disabled = true;
    result.textContent = `Считаем простые числа до ${n} в воркере…`;
    worker.postMessage({ n });
  });

  worker.onmessage = (event) => {
    running = false;
    button.disabled = false;
    const data = event.data;
    if (data.ok) {
      result.textContent =
        `Простых чисел до ${data.n}: ${data.count} (${data.time.toFixed(0)} мс)`;
      showToast('Воркер успешно завершил вычисления');
    } else {
      result.textContent = 'Ошибка воркера: ' + data.error;
      showToast('Ошибка воркера: ' + data.error, true);
    }
  };

  worker.onerror = (event) => {
    running = false;
    button.disabled = false;
    showToast('Воркер упал: ' + event.message, true);
  };
})();