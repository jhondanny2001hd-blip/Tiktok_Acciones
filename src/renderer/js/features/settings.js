export function initSettings() {
  const modalSettings = document.getElementById('modal-server-settings');
  const btnCloseSettings = document.getElementById('server-settings-close');
  const btnCancelSettings = document.getElementById('server-settings-cancel');
  const btnSaveSettings = document.getElementById('server-settings-save');
  const btnSettingsOpen = document.getElementById('btn-mc-settings');

  const inputLevelName = document.getElementById('settings-level-name');
  const inputXmx = document.getElementById('settings-xmx');
  const inputXms = document.getElementById('settings-xms');

  // Plugins Modal
  const modalPlugins = document.getElementById('modal-plugins');
  const btnClosePlugins = document.getElementById('plugins-close');
  const btnCancelPlugins = document.getElementById('plugins-cancel');
  const btnOpenPlugins = document.getElementById('btn-mc-plugins');
  const btnOpenPluginsFolder = document.getElementById('btn-open-plugins-folder');
  
  const pluginsConfig = [
    { id: 's2e-bedrock-box', btnId: 'btn-install-bedrockbox' },
    { id: 's2e-survival', btnId: 'btn-install-survival' }
  ];

  // Settings Logic
  const closeSettings = () => modalSettings.classList.add('hidden');
  const openSettings = async () => {
    try {
      const settings = await window.api.minecraft.getSettings();
      const streamerName = await window.api.config.get('streamerMcName') || '';
      
      if (settings) {
        inputLevelName.value = settings.levelName || 'world';
        inputXmx.value = settings.xmx || '2G';
        inputXms.value = settings.xms || '2G';
        document.getElementById('cfg-mc-username').value = streamerName;
      }
      modalSettings.classList.remove('hidden');
    } catch (e) {
      console.error('Error loading settings', e);
    }
  };

  const saveSettings = async () => {
    const settings = {
      levelName: inputLevelName.value || 'world',
      xmx: inputXmx.value || '2G',
      xms: inputXms.value || '2G'
    };
    const streamerName = document.getElementById('cfg-mc-username').value.trim();
    
    try {
      await window.api.minecraft.saveSettings(settings);
      await window.api.config.set('streamerMcName', streamerName);
      closeSettings();
    } catch (e) {
      console.error('Error saving settings', e);
    }
  };

  btnSettingsOpen?.addEventListener('click', openSettings);
  btnCloseSettings?.addEventListener('click', closeSettings);
  btnCancelSettings?.addEventListener('click', closeSettings);
  btnSaveSettings?.addEventListener('click', saveSettings);

  // Plugins Logic
  const closePlugins = () => modalPlugins.classList.add('hidden');
  const openPlugins = async () => {
    modalPlugins.classList.remove('hidden');
    for (const plugin of pluginsConfig) {
      const isInstalled = await window.api.minecraft.checkPlugin(plugin.id);
      const btn = document.getElementById(plugin.btnId);
      if (btn) {
        if (isInstalled) {
          btn.innerText = 'Instalado';
          btn.classList.add('btn-secondary');
          btn.classList.remove('btn-primary');
          btn.disabled = true;
        } else {
          btn.innerText = 'Instalar';
          btn.classList.add('btn-primary');
          btn.classList.remove('btn-secondary');
          btn.disabled = false;
        }
      }
    }
  };

  btnOpenPlugins?.addEventListener('click', openPlugins);
  btnClosePlugins?.addEventListener('click', closePlugins);
  btnCancelPlugins?.addEventListener('click', closePlugins);

  btnOpenPluginsFolder?.addEventListener('click', () => {
    window.api.minecraft.openPluginsFolder();
  });

  // Listener para instalaciones automáticas
  pluginsConfig.forEach(plugin => {
    const btn = document.getElementById(plugin.btnId);
    btn?.addEventListener('click', async () => {
      btn.innerText = 'Buscando...';
      const result = await window.api.minecraft.installPlugin(plugin.id);
      if (result.success) {
        btn.innerText = 'Instalado';
        btn.classList.add('btn-secondary');
        btn.classList.remove('btn-primary');
        btn.disabled = true;
      } else {
        alert('Plugin no encontrado localmente. Por favor instala StreamToEarn primero o descarga el plugin manualmente.');
        btn.innerText = 'Instalar';
      }
    });
  });
}
