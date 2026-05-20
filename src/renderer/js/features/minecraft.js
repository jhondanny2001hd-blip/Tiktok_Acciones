export function initMinecraftControls() {
  const btnStart = document.getElementById('btn-mc-start');
  const btnTerminal = document.getElementById('btn-mc-terminal');
  const modalTerminal = document.getElementById('modal-terminal');
  const terminalOut = document.getElementById('terminal-output');
  const terminalInput = document.getElementById('terminal-cmd');
  const terminalSend = document.getElementById('terminal-send');
  let isRunning = false;

  btnStart.addEventListener('click', async () => {
    if (!isRunning) {
      document.getElementById('mc-start-text').innerText = 'Iniciando...';
      const status = await window.api.minecraft.start();
      if (status.success) {
        document.getElementById('mc-start-text').innerText = 'Detener Servidor';
        btnStart.classList.replace('btn-minecraft', 'btn-danger');
        isRunning = true;
      }
    } else {
      document.getElementById('mc-start-text').innerText = 'Deteniendo...';
      const status = await window.api.minecraft.stop();
      if (status.success) {
        document.getElementById('mc-start-text').innerText = 'Iniciar Servidor';
        btnStart.classList.replace('btn-danger', 'btn-minecraft');
        isRunning = false;
      }
    }
  });

  btnTerminal.addEventListener('click', () => {
    modalTerminal.classList.remove('hidden');
  });

  document.getElementById('terminal-close').addEventListener('click', () => {
    modalTerminal.classList.add('hidden');
  });

  document.getElementById('btn-mc-folder').addEventListener('click', () => {
    window.api.minecraft.openFolder();
  });

  window.api.minecraft.onLog((line) => {
    const div = document.createElement('div');
    div.textContent = line;
    terminalOut.appendChild(div);
    terminalOut.scrollTop = terminalOut.scrollHeight;
  });

  const sendCmd = async () => {
    let cmd = terminalInput.value.trim();
    if (cmd) {
      if (cmd.startsWith('/')) {
        cmd = cmd.substring(1);
      }
      
      const divCmd = document.createElement('div');
      divCmd.innerHTML = `<span style="color:var(--text-muted)">$ /${cmd}</span>`;
      terminalOut.appendChild(divCmd);
      terminalOut.scrollTop = terminalOut.scrollHeight;

      terminalInput.value = '';

      const status = await window.api.minecraft.command(cmd);
      
      if (status.success && status.result) {
        const divRes = document.createElement('div');
        divRes.style.color = 'var(--text-muted)';
        divRes.textContent = status.result;
        terminalOut.appendChild(divRes);
        terminalOut.scrollTop = terminalOut.scrollHeight;
      } else if (!status.success) {
        const divErr = document.createElement('div');
        divErr.style.color = 'var(--danger)';
        divErr.textContent = `Error: ${status.error}`;
        terminalOut.appendChild(divErr);
        terminalOut.scrollTop = terminalOut.scrollHeight;
      }
    }
  };

  terminalSend.addEventListener('click', sendCmd);
  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendCmd();
  });
}
