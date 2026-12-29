# Plano — Doação com voz gravada (frontend)

Data: 2026-12-28 · Status: aprovado

## Contexto

Fatia de frontend da feature de doação com voz gravada. O backend (plano completo em `tipply-backend/docs/plans/2026-12-28-donation-voice-recording.md`) expõe `voiceRecordingEnabled`/`maxVoiceDuration`, novo endpoint multipart `POST /donations/donation/voice` e usa `minAudioAmount` para voz. Nesta fatia consumimos esses contratos; TTS continua sendo o modo padrão.

## Decisões de UI/UX

- A página pública (`/:username`) ganha o seletor **“Mensagem com TTS”** (padrão) e **“Gravar voz”**, exibido só quando `voiceRecordingEnabled` é `true`.
- No modo voz somem campo de mensagem e seletor de voz; ficam nome, gravador e valor. O submit envia `FormData` para `/donations/donation/voice`.
- Gravador: iniciar → parar (ou parada automática em `maxVoiceDuration`) → prévia via `AudioPlayer` (blob) → regravar. Estados de permissão negada/sem suporte/erro de processamento com mensagens pt-BR.
- Captura com `MediaRecorder` + `decodeAudioData`; mixagem mono, reamostragem para 16 kHz, corte no limite e WAV PCM 16 bits gerados no navegador (`app/util/wav.ts`).
- Validação RHF dinâmica: modo TTS usa `maxLength` + `minTextAmount`; modo voz usa `minAudioAmount` e exige gravação pronta. Áudio e modo vivem acima do formulário para sobreviver a “Editar doação” e “Gerar novo QR Code”.
- Valor mínimo exibido, presets e mensagens de erro acompanham o modo. Transcrição não é exibida ao doador antes do pagamento.
- Regras: em “Mensagem e moderação”, chave **Gravar voz** (default ligada) e slider de duração máxima **5–60s** (default 60); rótulos de `MinAmountsSection` passam a distinguir “Mensagem com TTS” e “Voz gravada”; `maxLength` deixa claro que vale só para TTS.
- Overlay e histórico não precisam de mudança estrutural: já usam `message`/`voiceUrl` e o card já corta em 2 linhas; histórico já mostra texto completo e player.

## Implementação

1. **Tipos/schema**: `StreamerProfile` (+ `voiceRecordingEnabled`, `maxVoiceDuration`); `api-schema.d.ts` sincronizado com os novos campos de `PublicUserEntity`, `DonationSettingsEntity`, `UpdateDonationSettingsDto` e a nova rota/operation.
2. **API** (`public-donations.ts`): `mapStreamerProfile`; `createVoiceDonation` + `buildVoiceDonationFormData` (nome opcional, valor em reais com 2 casas, `audio` WAV, timeout 45s).
3. **WAV** (`app/util/wav.ts`): `resampleToMono16k`, `encodeWavMono16`, `audioBufferToVoiceWav` + `wav.test.ts`.
4. **Hook** (`app/hooks/useVoiceRecorder.ts`): estados `idle|requesting|recording|processing|ready|error`, blob WAV, `previewUrl` (object URL com revoke), tempo decorrido, parada automática, limpeza de tracks/timers no reset/desmonte.
5. **UI doação**:
   - `Icon`: adicionar `microphone` e `stop-circle`.
   - `VoiceRecorder.tsx`: botões gravar/parar/regravar, contador e `AudioPlayer` de prévia.
   - `DonationForm.tsx`: seletor de modo, render condicional, mínimo/presets dinâmicos, erro de áudio ausente.
   - `UnifiedDonationCard.tsx` + `useDonationPayment.ts`: estado de modo + hook do gravador, resolver dinâmico, `DonationRequest` tipado, criação/regeração para TTS ou voz.
   - `routes/public/$username.tsx`: despacha para `createDonation` ou `createVoiceDonation`.
6. **Regras**: `donation-settings-validator.ts`, `routes/private/widgets/regras.tsx` (action/fallback), `ModerationSection.tsx` (toggle + duração), `MinAmountsSection.tsx` (rótulos).
7. **Testes**: `app/util/wav.test.ts` (header/duração/reamostragem/limite); `app/api/modules/public-donations.test.ts` para `buildVoiceDonationFormData` e `mapStreamerProfile` se viável em Node.
8. **Verificação**: `pnpm typecheck`, `pnpm test`, `pnpm build`.

## Riscos / premissas

- `MediaRecorder`/`decodeAudioData` variam entre navegadores (Safari iOS grava `audio/mp4`); validar em dispositivo real. Sem suporte, UI mostra erro e o modo TTS segue disponível.
- Sem backend rodando localmente, `api-schema.d.ts` é atualizado manualmente conforme os DTOs/entities do backend; regenerar com `pnpm update:apischema` quando a API estiver disponível.
