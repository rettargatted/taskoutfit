<!-- Made by scripts/build.py from packaging/i18n/it.txt: edit that file -->
<p align="center"><img src="../../assets/cover-en.png" alt="taskoutfit" width="100%"></p>

<h1 align="center">taskoutfit</h1>

<p align="center"><b>Un sistema di lavoro completo per i programmi di IA, con una sola installazione: istruzioni, regole professionali, competenze, controlli indipendenti, memoria, protezione e scelta del modello.</b></p>

<p align="center" id="languages">
<a href="../../README.md">English</a> · <a href="../../docs/i18n/uk.md">Українська</a> · <a href="../../README.ru.md">Русский</a> · <a href="../../docs/i18n/zh.md">简体中文</a> · <a href="../../docs/i18n/es.md">Español</a> · <a href="../../docs/i18n/pt.md">Português (Brasil)</a> · <a href="../../docs/i18n/fr.md">Français</a> · <a href="../../docs/i18n/de.md">Deutsch</a> · <a href="../../docs/i18n/ja.md">日本語</a> · <a href="../../docs/i18n/ko.md">한국어</a> · <a href="../../docs/i18n/hi.md">हिन्दी</a> · <b>Italiano</b>
</p>

<p align="center"><sub>Traduzione dell'essenziale. La versione completa e più recente: <a href="../../README.md">English</a></sub></p>

## Installazione

**Un solo messaggio per la Sua IA.** Copi questo testo e lo invii al programma di IA che utilizza. Il programma riconosce dove è in esecuzione, installa il plugin e lo configura. Può chiederLe di approvare i comandi.

```text
Installa e configura taskoutfit per me: https://github.com/rettargatted/taskoutfit
Leggi https://raw.githubusercontent.com/rettargatted/taskoutfit/main/INSTALL.md e segui la parte relativa al programma in cui sei in esecuzione.
Esegui tu tutti i passaggi, scegli le impostazioni consigliate e verifica il risultato. Rivolgiti a me solo per ciò che non puoi fare senza di me.
Lascia invariati le mie impostazioni, i miei file e gli altri plugin.
Se non hai accesso al mio computer, non è possibile installare nulla. Dillo in una frase, indica Claude Code, Codex e Gemini CLI come programmi in cui questo messaggio installa tutto e, da ora in poi, segui in questa chat le regole di quella pagina.
Se neanche la pagina si apre, da ora in poi segui in questa chat queste regole: valuta la richiesta in base allo scopo, verifica i fatti, calcola le cifre, confronta il risultato con la richiesta e indica ciò che non è stato verificato.
```

Una chat su un sito web non può installare programmi. In quel caso lo stesso testo applica le regole alla chat corrente.

## Una sola installazione, l’intero sistema

Le parti lavorano insieme: il livello della richiesta decide quali partecipano, quindi una domanda semplice non paga per le altre.

| Parte | Programmi sul computer | Chat sui siti web |
|---|---|---|
| Istruzioni: capire l’obiettivo, rispondere con chiarezza, non inventare, verificare prima di consegnare | sì | sì, incollando un testo |
| Cinque livelli: quanta cura riceve una richiesta | sì | – |
| Regole e 426 metodi per 142 professioni e attività | sì | competenze da caricare dove sono accettate |
| Competenze: pianificazione, prompt, revisione estesa, miglioramento delle Sue impostazioni | sì | competenze da caricare dove sono accettate |
| Controllo indipendente del lavoro importante | sì | – |
| Memoria: le Sue correzioni e il punto in cui una chat si è fermata | sì | – |
| Protezione: i comandi distruttivi attendono la Sua approvazione, copie delle impostazioni | sì | – |
| Scelta di un modello adatto | in Claude Code, Gemini CLI e OpenCode | – |

Tutte le parti funzionano in Claude Code; che cosa supporta ciascuno degli altri programmi: [PLUGINS](../PLUGINS.md). Il sistema non cambia il modello in sé; che cosa è stato misurato e che cosa no: [MEASUREMENTS](../MEASUREMENTS.md).

## Chat sui siti web e nelle app

Senza terminale e senza installazione: apra il Suo servizio, copi il testo pronto e lo incolli nelle impostazioni.

| Servizio | Testo | Dove incollarlo | Limite, caratteri |
|---|---|---|---|
| ChatGPT, Free e Go | [Apri e copia](../chats/chatgpt-free.md) | Settings → Personalization → Custom instructions | 1,500 |
| ChatGPT, piani a pagamento | [Apri e copia](../chats/chatgpt.md) | Settings → Personalization → Custom instructions | 5,000 |
| Claude | [Apri e copia](../chats/claude.md) | Settings → Your Claude → Instructions | non pubblicato |
| Gemini | [Apri e copia](../chats/gemini.md) | Settings → Personal Intelligence → Instructions for Gemini | non pubblicato |
| Microsoft Copilot | [Apri e copia](../chats/copilot.md) | Chat settings → Personalization → Custom instructions | non pubblicato |
| Grok | [Apri e copia](../chats/grok.md) | Settings → Customize → Custom instructions | 4.000, non ufficiale |
| DeepSeek | [Apri e copia](../chats/deepseek.md) | primo messaggio di una nuova chat | nessun campo trovato |
| Perplexity | [Apri e copia](../chats/perplexity.md) | All settings → Personalization → Custom instructions | non pubblicato |
| Qwen Chat | [Apri e copia](../chats/qwen.md) | Settings → Personalization | non pubblicato |
| Mistral Vibe (Le Chat) | [Apri e copia](../chats/mistral.md) | Context → Instructions | non pubblicato |
| Qualsiasi altra chat | [Apri e copia](../chats/first-message.md) | primo messaggio di una nuova chat | |

Il testo è in inglese; la chat risponde nella Sua lingua. Una chat su un sito web riceve solo le regole; i livelli e i controlli indipendenti funzionano nei programmi sul computer. Gli stessi testi come file e competenze da caricare dove il servizio le accetta: [docs/chats](../chats/README.md), [releases](https://github.com/rettargatted/taskoutfit/releases/latest)

## Installazione manuale

Per l’installazione autonoma, apra la sezione adatta. Al termine, apra una nuova chat.

<details>
<summary><b>Claude Code</b></summary>

Eseguire il comando in un terminale e aprire una nuova chat. Con il primo messaggio inizia una breve configurazione.

```bash
claude plugin install taskoutfit --marketplace rettargatted/taskoutfit
```

</details>

<details>
<summary><b>GitHub Copilot CLI</b></summary>

Esegua in un terminale:

```bash
copilot plugin marketplace add rettargatted/taskoutfit
copilot plugin install taskoutfit@taskoutfit
```

</details>

<details>
<summary><b>VS Code</b></summary>

Apra il riquadro comandi, scelga **Chat: Install Plugin from Source** e inserisca questo indirizzo:

```
https://github.com/rettargatted/taskoutfit
```

</details>

<details>
<summary><b>Codex</b></summary>

Esegua in un terminale, poi digiti `/hooks` in Codex e approvi gli hook di taskoutfit:

```bash
codex plugin marketplace add rettargatted/taskoutfit
codex plugin add taskoutfit@taskoutfit
```

</details>

<details>
<summary><b>Gemini CLI</b></summary>

Esegua in un terminale e confermi l’installazione quando il programma lo chiede:

```bash
gemini extensions install https://github.com/rettargatted/taskoutfit --ref gemini
```

</details>

<details>
<summary><b>Cursor</b></summary>

Esegua in un terminale, poi riavvii Cursor:

```bash
git clone https://github.com/rettargatted/taskoutfit ~/taskoutfit
mkdir -p ~/.cursor/plugins/local
cp -R ~/taskoutfit/plugin ~/.cursor/plugins/local/taskoutfit
```

</details>

<details>
<summary><b>OpenCode</b></summary>

Esegua in un terminale:

```bash
opencode plugin add 'github:rettargatted/taskoutfit::path:plugin'
```

</details>

<details>
<summary><b>Qwen Code</b></summary>

Esegua in un terminale e confermi l’installazione quando il programma lo chiede:

```bash
git clone -b qwen https://github.com/rettargatted/taskoutfit ~/taskoutfit-qwen
qwen extensions install ~/taskoutfit-qwen
```

</details>

<details>
<summary><b>Factory Droid</b></summary>

Esegua in un terminale:

```bash
droid plugin marketplace add https://github.com/rettargatted/taskoutfit
droid plugin install taskoutfit@taskoutfit --scope user
```

</details>

<details>
<summary><b>Google Antigravity</b></summary>

Esegua in un terminale e confermi l’installazione quando il programma lo chiede:

```bash
git clone -b antigravity https://github.com/rettargatted/taskoutfit ~/taskoutfit-antigravity
agy plugin install ~/taskoutfit-antigravity
```

</details>

<details>
<summary><b>Più programmi insieme, solo come testo</b></summary>

Il programma di installazione aggiunge le regole e le competenze ai programmi che trova, senza codice che si esegua da solo. Mostra ogni modifica prevista e procede solo dopo la Sua conferma.

```bash
git clone https://github.com/rettargatted/taskoutfit ~/taskoutfit
python3 ~/taskoutfit/install.py
```

</details>

Funzioni e stato di ogni plugin: [PLUGINS](../PLUGINS.md)

Requisito: Python 3.9 o successivo. Nessun'altra dipendenza.

## La differenza in pratica

| Richiesta | Risultato frequente senza regole | Con taskoutfit |
|---|---|---|
| «Fai una pagina per la nostra caffetteria» | La pagina viene creata subito, con prezzi inventati e senza controllo sul telefono | Prima si definiscono pubblico, contenuto e criteri di accettazione. La pagina viene esaminata alla larghezza di telefono e computer e i dati mancanti sono elencati |
| «Non funziona ancora» | Si prova un'altra ipotesi | L'errore viene riprodotto, la causa individuata e corretta, e lo scenario iniziale ripetuto |
| «Prezzi in euro, l'ho già detto» | L'indicazione si perde nella chat successiva | L'indicazione viene salvata e applicata nelle chat successive |
| «Qual è la differenza tra TCP e UDP?» | Una risposta | Una risposta, senza passaggi aggiuntivi |

## Come funziona

<p align="center"><img src="../../assets/demo-en.gif" alt="Come funziona" width="100%"></p>

Ogni richiesta riceve uno di cinque livelli, in base alla quantità di lavoro e al costo di un errore. La scelta è automatica e non richiede comandi. Una domanda non riceve passaggi aggiuntivi; un compito importante riceve regole professionali e un controllo indipendente; un progetto critico riceve una specifica, agenti separati per il lavoro, la revisione e i test, e un consiglio di tre membri.

<p align="center"><img src="../../assets/levels-en.png" alt="Cinque livelli, da una domanda a un progetto critico" width="100%"></p>

In Claude Code il programma restituisce il lavoro finché manca un controllo obbligatorio. Il numero di restituzioni è limitato e i controlli non completati sono indicati nella risposta. [HOW-IT-WORKS](../HOW-IT-WORKS.md)

## Professioni e compiti

Regole per 142 professioni e compiti, 426 metodi di lavoro e 13 standard dettagliati. Le regole applicabili sono scelte per ogni richiesta e solo quelle vengono caricate; le altre non occupano spazio nella chat. Ogni scheda indica anche gli approcci del settore e dove trovare esempi attuali; nel lavoro creativo la direzione si sceglie in base al cliente.

<p align="center"><a href="../PROFESSIONS.md"><img src="../../assets/professions-en.png" alt="Professioni e compiti" width="100%"></a></p>

Le schede su salute, diritto, finanza ed edilizia contengono regole generali di lavoro. Non sostituiscono un professionista abilitato.

## Componenti

| Componente | Funzione |
|---|---|
| **checks** | Determina la profondità della verifica per ogni richiesta |
| **briefs** | Trasforma una richiesta breve in una specifica |
| **professional rules** | Applica gli standard della professione pertinente |
| **corrections** | Salva le correzioni dell'utente e le applica in seguito |
| **working rules** | Richiede verifiche al posto di supposizioni e nessuna modifica oltre la richiesta |
| **planner** | Gestisce grandi progetti attraverso più chat |
| **prompt writer** | Prepara prompt per altri strumenti di IA: immagini, video, voce e codice |
| **strict check** | Revisione approfondita per salute, denaro, diritto ed eliminazioni irreversibili |
| **tool offers** | Consiglia uno strumento da un elenco verificato. L'installazione richiede approvazione |
| **my skills** | Tiene conto delle skill già installate |
| **model choice** | In Claude Code assegna a ogni richiesta un modello adatto, mai superiore a quello scelto per la chat |
| **command guard** | Trattiene un comando che distruggerebbe del lavoro finché non si dà il consenso |
| **short output** | Accorcia i lunghi output di test e build. Gli errori restano interi e il testo completo è conservato in un file |
| **continuation** | Annota dove si è fermata una chat, così la successiva nella stessa cartella può proseguire |
| **backups** | Crea ogni settimana una copia locale delle impostazioni di Claude |
| **weekly search** | Disattivato finché non lo attiva. In Claude Code, una volta alla settimana cerca nuovi metodi nei settori in cui lavora. Usa il suo piano: al massimo tre chiamate brevi a settimana, ciascuna limitata a 0,25 $ |

Scrivere le richieste in italiano; anche le risposte saranno in italiano. I comandi sono uguali in tutte le lingue:

| Messaggio | Effetto |
|---|---|
| `taskoutfit off briefs` / `taskoutfit on briefs` | Disattiva o attiva un componente |
| `taskoutfit off` / `taskoutfit off everywhere` | Sospende taskoutfit in questa chat o in tutte |
| `taskoutfit 1: …` | Imposta il livello manualmente, da 0 a 4 |
| `remember: …` | Salva una regola per tutte le chat successive |
| `continue the last chat` | Riprende da dove si è fermata la chat precedente in questa cartella |
| `taskoutfit usage` | Mostra l'uso degli ultimi giorni per modello e progetto |
| `taskoutfit status` | Esegue un autocontrollo, senza chiamate al modello |

## Configurazione esistente

taskoutfit funziona con la configurazione già presente. Su richiesta esamina CLAUDE.md, regole e skill e propone miglioramenti. Ogni modifica è mostrata per intero ed eseguita solo dopo l'approvazione; le versioni precedenti sono conservate e possono essere ripristinate.

Per chi arriva da un altro progetto, una tabella di dodici progetti noti mostra che cosa sostituisce che cosa. [SWITCHING](../SWITCHING.md)

## Compatibilità

| Programma | Stato | Modello |
|---|---|---|
| Claude Code | **verificato** | taskoutfit lo sceglie per ogni richiesta |
| Gemini CLI | **verificato** | taskoutfit sposta le domande semplici da Pro a Flash (sperimentale) |
| OpenCode | **verificato** | taskoutfit sposta le domande semplici a un modello meno costoso dello stesso fornitore (sperimentale) |
| GitHub Copilot CLI, Codex | **verificato** | il modello scelto dall'utente |
| VS Code, Cursor, Qwen Code, Google Antigravity, Factory Droid | sperimentale | il modello scelto dall'utente |

*Verificato*: installato, con caricamento confermato dal programma. *Sperimentale*: realizzato secondo la documentazione ufficiale del programma e non ancora confermato al suo interno. Se un programma non consente a un plugin di cambiare modello, manca solo questa funzione.

## Sicurezza e privacy

- Nessun server, account, telemetria o servizio in background
- Non vengono richieste password o chiavi
- Tutti i dati sono salvati localmente e possono essere rimossi del tutto

[SECURITY](../../SECURITY.md)

## Quanto costa?

taskoutfit è gratuito. In una chat di Claude Code con Opus una richiesta ordinaria ha consumato dal 45 al 61% in meno rispetto a senza taskoutfit, perché risponde Sonnet; una importante ha consumato dal 10 al 14% in più, perché segue un controllo. In una chat con Sonnet una domanda semplice ha consumato dall'82 all'88% in meno, perché risponde Haiku; le altre richieste lì non costano meno. [MEASUREMENTS](../MEASUREMENTS.md#cost-since-080)

## Aggiornamento e rimozione

| | Claude Code | Altri programmi |
|---|---|---|
| Aggiornare | `claude plugin update taskoutfit@taskoutfit` | [PLUGINS](../PLUGINS.md) |
| Rimuovere | `remove taskoutfit completely`, `claude plugin uninstall taskoutfit@taskoutfit` | [PLUGINS](../PLUGINS.md) |

<sub>Progetto indipendente, non affiliato ad Anthropic né ai produttori degli altri programmi. [MIT](../../LICENSE)</sub>
