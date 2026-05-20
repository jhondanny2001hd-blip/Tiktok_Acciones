export async function initTTS() {
  const engineRadios = document.querySelectorAll('input[name="tts-engine"]');
  const elevenlabsSettings = document.getElementById('tts-elevenlabs-settings');
  const systemSettings = document.getElementById('tts-system-settings');
  const systemVoiceSelect = document.getElementById('tts-system-voice');
  const btnTest = document.getElementById('btn-tts-test');
  const volSlider = document.getElementById('tts-volume');
  const volVal = document.getElementById('tts-vol-val');
  const ttsEnabledToggle = document.getElementById('tts-enabled');

  // Default configuration
  let ttsConfig = {
    enabled: false,
    engine: 'system',
    systemVoiceIndex: 0,
    elevenlabsKey: '',
    elevenlabsVoice: '',
    volume: 100,
    cooldown: 0,
    maxLength: 150,
    allowedUsers: 'all',
    filterMode: 'all',
    commandPrefix: '!tts'
  };

  try {
    const saved = await window.api.config.get('tts');
    if (saved) ttsConfig = { ...ttsConfig, ...saved };
  } catch (e) {
    console.warn("Could not load TTS config");
  }

  // --- Initialize UI with saved config ---
  if (ttsEnabledToggle) ttsEnabledToggle.checked = ttsConfig.enabled;
  document.querySelector(`input[name="tts-engine"][value="${ttsConfig.engine}"]`).checked = true;
  document.getElementById('tts-api-key').value = ttsConfig.elevenlabsKey || '';
  document.getElementById('tts-voice-id').value = ttsConfig.elevenlabsVoice || '';
  document.getElementById('tts-volume').value = ttsConfig.volume;
  if (volVal) volVal.textContent = ttsConfig.volume;
  document.getElementById('tts-cooldown').value = ttsConfig.cooldown;
  document.getElementById('tts-max-length').value = ttsConfig.maxLength;
  
  const userRadio = document.querySelector(`input[name="tts-users"][value="${ttsConfig.allowedUsers}"]`);
  if (userRadio) userRadio.checked = true;
  
  const filterRadio = document.querySelector(`input[name="tts-filter"][value="${ttsConfig.filterMode}"]`);
  if (filterRadio) filterRadio.checked = true;
  
  document.getElementById('tts-command').value = ttsConfig.commandPrefix;

  // Toggle UI visibility based on Engine Selection
  const updateEngineUI = (engine) => {
    if (engine === 'elevenlabs') {
      elevenlabsSettings.style.display = 'block';
      systemSettings.style.display = 'none';
    } else {
      elevenlabsSettings.style.display = 'none';
      systemSettings.style.display = 'block';
    }
  };
  updateEngineUI(ttsConfig.engine);

  engineRadios.forEach(radio => {
    radio.addEventListener('change', (e) => updateEngineUI(e.target.value));
  });

  // Load System Voices
  const loadVoices = () => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    
    systemVoiceSelect.innerHTML = '';
    let foundSaved = false;
    voices.forEach((voice, index) => {
      const option = document.createElement('option');
      option.value = index;
      option.textContent = `${voice.name} (${voice.lang})`;
      
      if (index === parseInt(ttsConfig.systemVoiceIndex)) {
        option.selected = true;
        foundSaved = true;
      } else if (!foundSaved && voice.lang.startsWith('es') && voice.localService) {
        option.selected = true; // Fallback to Spanish if saved not found
      }
      
      systemVoiceSelect.appendChild(option);
    });
  };

  loadVoices();
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  // Update Volume text
  volSlider.addEventListener('input', (e) => {
    volVal.textContent = e.target.value;
  });

  // Play audio function for the queue
  const playTTS = async (text, onEndCallback) => {
    if (!text) {
      if (onEndCallback) onEndCallback();
      return;
    }

    const engine = ttsConfig.engine;
    const volume = parseInt(ttsConfig.volume) / 100;

    if (engine === 'system') {
      const voices = window.speechSynthesis.getVoices();
      const utterance = new SpeechSynthesisUtterance(text);
      if (voices[ttsConfig.systemVoiceIndex]) {
        utterance.voice = voices[ttsConfig.systemVoiceIndex];
      }
      utterance.volume = volume;
      utterance.onend = () => { if (onEndCallback) onEndCallback(); };
      utterance.onerror = () => { if (onEndCallback) onEndCallback(); };
      
      window.speechSynthesis.speak(utterance);
    } 
    else if (engine === 'elevenlabs') {
      if (!ttsConfig.elevenlabsKey || !ttsConfig.elevenlabsVoice) {
        if (onEndCallback) onEndCallback();
        return;
      }

      try {
        const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${ttsConfig.elevenlabsVoice}?output_format=mp3_44100_128`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'xi-api-key': ttsConfig.elevenlabsKey
          },
          body: JSON.stringify({
            text: text,
            model_id: "eleven_multilingual_v2"
          })
        });

        if (!response.ok) throw new Error("Error en la API de ElevenLabs");

        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        audio.volume = volume;
        audio.onended = () => { if (onEndCallback) onEndCallback(); };
        audio.onerror = () => { if (onEndCallback) onEndCallback(); };
        audio.play();
      } catch (err) {
        console.error("ElevenLabs error:", err);
        if (onEndCallback) onEndCallback();
      }
    }
  };

  // TTS Queue Processing
  const ttsQueue = [];
  let isSpeaking = false;
  let lastSpeakTime = 0;

  const processQueue = () => {
    if (isSpeaking || ttsQueue.length === 0) return;
    
    const cooldownMs = (parseInt(ttsConfig.cooldown) || 0) * 1000;
    const timeSinceLast = Date.now() - lastSpeakTime;
    
    if (timeSinceLast < cooldownMs) {
      setTimeout(processQueue, cooldownMs - timeSinceLast);
      return;
    }

    isSpeaking = true;
    const text = ttsQueue.shift();
    
    playTTS(text, () => {
      isSpeaking = false;
      lastSpeakTime = Date.now();
      processQueue();
    });
  };

  // Test Voice Logic
  btnTest.addEventListener('click', () => {
    // Para probar, guardamos los ajustes temporalmente en la variable ttsConfig
    ttsConfig.engine = document.querySelector('input[name="tts-engine"]:checked').value;
    ttsConfig.volume = document.getElementById('tts-volume').value;
    ttsConfig.systemVoiceIndex = document.getElementById('tts-system-voice').value;
    ttsConfig.elevenlabsKey = document.getElementById('tts-api-key').value;
    ttsConfig.elevenlabsVoice = document.getElementById('tts-voice-id').value;

    if (ttsConfig.engine === 'system' && !window.speechSynthesis.getVoices()[ttsConfig.systemVoiceIndex]) {
      alert("Por favor selecciona una voz del sistema.");
      return;
    }

    btnTest.textContent = "Cargando...";
    playTTS("Hola, esta es una prueba de sonido para el chat.", () => {
      btnTest.textContent = "▶ Probar Voz";
    });
  });

  // Guardar configuración
  const btnSave = document.getElementById('btn-save-tts-config');
  if (btnSave) {
    btnSave.addEventListener('click', async () => {
      ttsConfig = {
        enabled: document.getElementById('tts-enabled').checked,
        engine: document.querySelector('input[name="tts-engine"]:checked').value,
        systemVoiceIndex: document.getElementById('tts-system-voice').value,
        elevenlabsKey: document.getElementById('tts-api-key').value,
        elevenlabsVoice: document.getElementById('tts-voice-id').value,
        volume: document.getElementById('tts-volume').value,
        cooldown: document.getElementById('tts-cooldown').value,
        maxLength: document.getElementById('tts-max-length').value,
        allowedUsers: document.querySelector('input[name="tts-users"]:checked').value,
        filterMode: document.querySelector('input[name="tts-filter"]:checked').value,
        commandPrefix: document.getElementById('tts-command').value
      };
      
      try {
        await window.api.config.set('tts', ttsConfig);
        const btnOriginalText = btnSave.textContent;
        btnSave.textContent = "✅ Guardado";
        setTimeout(() => btnSave.textContent = btnOriginalText, 2000);
      } catch (err) {
        alert("Error al guardar la configuración.");
      }
    });
  }

  // Escuchar eventos reales del Live
  if (window.api && window.api.tiktok && window.api.tiktok.onEvent) {
    window.api.tiktok.onEvent((event) => {
      if (!ttsConfig.enabled || event.type !== 'comment') return;

      const isMod = event.isModerator;
      const isSub = event.subscriber;
      // En tiktok-live-connector, followRole: 1 es seguidor, 2 es amigos mutuos. 0 es no seguidor.
      const isFollower = event.followRole >= 1;
      
      // Filtro de usuarios
      if (ttsConfig.allowedUsers === 'mods' && !isMod) return;
      if (ttsConfig.allowedUsers === 'subs' && !isSub && !isMod) return;
      if (ttsConfig.allowedUsers === 'followers' && !isFollower && !isSub && !isMod) return;
      
      let textToSpeak = event.comment.trim();
      
      // Filtro de contenido
      if (ttsConfig.filterMode === 'cmd') {
        const prefix = ttsConfig.commandPrefix || '!tts';
        if (!textToSpeak.toLowerCase().startsWith(prefix.toLowerCase())) return;
        textToSpeak = textToSpeak.slice(prefix.length).trim();
      } else if (ttsConfig.filterMode === 'dot') {
        if (!textToSpeak.endsWith('.')) return;
      }

      if (!textToSpeak) return;

      // Limitar longitud
      const maxLen = parseInt(ttsConfig.maxLength) || 150;
      if (textToSpeak.length > maxLen) {
        textToSpeak = textToSpeak.slice(0, maxLen) + "...";
      }

      // Añadir a la cola
      const message = `${event.nickname} dice: ${textToSpeak}`;
      ttsQueue.push(message);
      processQueue();
    });
  }
}
