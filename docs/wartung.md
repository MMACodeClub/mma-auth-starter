## SDK-Version und bestehende Projekte aktualisieren

Die Vorlage lädt **`/sdk/v1.2.0.js`** mit einem SHA-384-Integritätswert (`integrity`) und `crossorigin="anonymous"`. Diese Version bleibt unverändert. Für ein SDK-Update werden Adresse **und** Integritätswert in `public/index.html` bewusst gemeinsam ersetzt. Der Auth-Service veröffentlicht die Werte unter `/sdk/releases.json`. Die unversionierte `/sdk.js` bleibt für bestehende Integrationen verfügbar und erhält zentrale Korrekturen.

**Reihenfolge für diese Änderung:** Zuerst den Auth-Service mit der neuen SDK-Version veröffentlichen und deren Erreichbarkeit prüfen, dann den Starter aktualisieren. Eine noch nicht veröffentlichte Version kann der Browser nicht laden.

Bei einer **bestehenden Datenbank nach der ursprünglichen Starter-Struktur**:

1. Sichere deine Projektdatenbank.
2. Prüfe [migrations/2026-11-auth-ids.sql](../migrations/2026-11-auth-ids.sql). Die Migration setzt die ursprünglichen Tabellen und den automatisch vergebenen Fremdschlüsselnamen `notes_ibfk_1` voraus. Bei eigener Struktur zuerst anpassen. Sie entfernt die Spalten `name` und `email` und vereinheitlicht die ID-Spalten; Notizen bleiben erhalten. MySQL-DDL führt implizite Commits aus.
3. Importiere die geprüfte Migration in einem Wartungsfenster und lade danach die neuen PHP-Dateien hoch. Bis beides passt, bleiben API-Anfragen geschlossen. `schema.sql` allein aktualisiert bestehende Tabellen nicht.
4. Prüfe Anmeldung, eigene Notizen und Löschen. Bestehende Projekte mit mehr als 100 Notizen behalten diese; weitere Notizen sind erst unterhalb des Limits möglich.

Es werden keine Datenbanken automatisch migriert.

## Automatisierte Prüfungen für die Vorlage

Für Tests brauchst du Node >=22 und PHP 8.4 oder 8.5 mit cURL/PDO-MySQL. Node und Docker werden **nicht** für dein Hostpoint-Projekt benötigt.

```sh
npm ci
npx playwright install chromium
npm test                 # Browser: private Ansicht, Schreibsperre, Abbruch, Bestätigung
npm run test:integration  # echtes PHP + kurzlebiger, isolierter MySQL-Dockercontainer
npm run test:headers      # tatsächliche HTML-Header mit lokalem Apache
```

Die Integrationstests verwenden ausschliesslich künstliche Konten, eine temporäre HTTPS-Auth-Gegenstelle mit eigener Test-CA und eine neue MySQL-Testdatenbank. Sie prüfen zwei Nutzer, fremde Notiz-IDs, Projektbindung, Auth-Ausfälle, ungültige Konfiguration, parallele Anfragen am Limit und die Migration. Echte `config.php` und Projektdatenbanken werden nicht gelesen oder verändert. Testcontainer und temporäre Dateien werden entfernt. Standardimage: `mysql:8.4.13`; über `MMA_TEST_MYSQL_IMAGE` austauschbar. Die Containerdaten liegen im RAM.

Der Apache-Test verwendet auf macOS `/usr/sbin/httpd` und `/usr/libexec/apache2`; andere Installationen können `MMA_TEST_HTTPD` und `MMA_TEST_APACHE_MODULES` setzen. Die angegebene `TypesConfig` setzt `/etc/apache2/mime.types` voraus.

[MIT-Lizenz](LICENSE)
