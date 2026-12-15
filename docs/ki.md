# Eine Projektidee mit PHP kürzen

Ziel ist ein kurzer Titel für eine erfundene Projektidee. Dieses optionale Beispiel setzt eine freigegebene HTTPS-Schnittstelle voraus, die Chat Completions mit `messages`, `max_tokens` und `choices[0].message.content` unterstützt. Verwende nur Testdaten und einen Schlüssel mit kleinem, festem Budget. Prüfe die Kosten und aktiviere Aufruflimits beim Anbieter, bevor du die Funktion veröffentlichst.

## 1. Nur in config.php

Ergänze diese Felder mit den Angaben des Anbieters. URL, Modell und Schlüssel legt der Server fest. Übernimm sie nie aus dem Formular.

```php
'ai_url' => 'https://anbieter.example/v1/chat/completions',
'ai_model' => 'DEIN_MODELL',
'ai_key' => 'DEIN_SCHLUESSEL',
```

## 2. In public/api/title.php

```php
<?php
require_once __DIR__ . '/../../app/auth.php';
$config = require __DIR__ . '/../../app/load-config.php';
$user = mma_require_user($config);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') json_error(405, 'Nur POST.');

$idea = read_json()['idea'] ?? null;
if (!is_string($idea) || trim($idea) === '' || strlen($idea) > 300) {
    json_error(400, 'Bitte gib eine kurze Idee ein.');
}
if (parse_url($config['ai_url'], PHP_URL_SCHEME) !== 'https') {
    json_error(503, 'Bitte prüfe die Konfiguration.');
}
$curl = curl_init($config['ai_url']);
curl_setopt_array($curl, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 7,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'Authorization: Bearer ' . $config['ai_key'],
    ],
    CURLOPT_POSTFIELDS => json_encode([
        'model' => $config['ai_model'],
        'max_tokens' => 40,
        'messages' => [
            ['role' => 'system', 'content' => 'Antworte nur mit einem kurzen deutschen Projekttitel.'],
            ['role' => 'user', 'content' => $idea],
        ],
    ]),
]);
$data = json_decode((string) curl_exec($curl), true);
$title = $data['choices'][0]['message']['content'] ?? null;
if (curl_getinfo($curl, CURLINFO_HTTP_CODE) !== 200 || !is_string($title)) {
    json_error(502, 'Der Titeldienst ist gerade nicht verfügbar.');
}
echo json_encode(['title' => $title]);
```

## 3. Im Browser testen

Führe das Beispiel angemeldet in der Browserkonsole deiner Projektadresse aus. Zeige die Antwort im eigenen Interface mit `textContent` an. Der Aufruf sendet nur die Idee an den Anbieter. Deine MMA-ID und das Login-Token bleiben im eigenen System.

```js
const response = await mmaAuth.fetch('api/title.php', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ idea: 'Mitbewohner teilen Rezepte für übrig gebliebenes Gemüse' })
});
const result = await response.json();
console.log(response.ok ? result.title : result.error);
```

Teste die leere Eingabe. Der Endpunkt muss mit 400 antworten, ohne den Anbieter aufzurufen.
