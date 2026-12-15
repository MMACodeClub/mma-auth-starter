# MMA Auth Starter

Baue deine eigene Web-App mit HTML, CSS, JavaScript, PHP und MySQL. Zum Einstieg kannst du persönliche Notizen erstellen, lesen, bearbeiten und löschen.

**[Eigene Kopie erstellen](https://github.com/MMACodeClub/mma-auth-starter/generate)** · [Login verstehen](https://auth.mmacodeclub.ch/lernen) · [Lernrezepte](https://auth.mmacodeclub.ch/rezepte) · [IoT-Vorlage](https://github.com/MMACodeClub/mma-iot-starter)

## Lokal ausprobieren

Öffne deine Kopie im Editor. Starte mit PHP 8.4 oder 8.5 im Projektordner und öffne [die Vorschau](http://127.0.0.1:8080).

```sh
php -S 127.0.0.1:8080 -t public dev/router.php
```

Wechsle zwischen Lea, Sam, leerer Liste, Fehler und Abmeldung. Die Vorschau verwendet nur Beispieldaten und setzt sie beim Neuladen zurück. Sie braucht weder Datenbank noch Konto. Mit Ctrl+C beendest du sie.

## Auf Hostpoint einrichten

1. **Datenbank** – Erstelle eine leere Projektdatenbank. Importiere `schema.sql` in phpMyAdmin. Das ergibt `users` für die MMA-ID und `notes` für deine Notizen.
2. **Konfiguration** – Kopiere `config.example.php` nach `config.php`. Übernimm die vier Datenbankangaben aus dem Control Panel. Setze `app_origin` auf deine genaue Adresse wie `https://projekt.example.ch` ohne Pfad und ohne abschliessenden Schrägstrich. Lass `auth_url` stehen. Die Kopie mit deinen Zugangsdaten bleibt aus Git ausgeschlossen.
3. **Website** – Aktiviere HTTPS, PHP 8.4 oder 8.5, cURL und PDO MySQL. Setze den [Document-Root](https://support.hostpoint.ch/de/produkte/webhosting/erste-schritte/wo-liegt-das-document-root-meiner-website) auf `www/dein-projekt/public`.
4. **Upload** – Lade per [SFTP](https://support.hostpoint.ch/de/produkte/webhosting/erste-schritte/wie-verbinde-ich-mich-via-ftp-sftp-auf-meinen-server) nur die folgenden drei Einträge nach `www/dein-projekt/`. Übertrage auch beide versteckten Dateien.
   ```text
   app/
   config.php
   public/
     .htaccess
     api/.htaccess
     … weitere Dateien aus public
   ```
5. **Login** – [Erstelle dein Konto](https://auth.mmacodeclub.ch/registrieren) mit dem Klassencode und bestätige deine E-Mail. Trage deine Projektadresse bei der Registrierung oder unter [Mein Konto → Domains](https://auth.mmacodeclub.ch/konto#domains) ein. Für Subdomains von mmacodeclub.ch entfällt dieser Schritt.
6. **Prüfen** – Öffne die Projektadresse. Folge der Checkliste und melde dich an. Erstelle eine Notiz, ändere sie, lade neu und lösche sie. Stelle danach `setup` in `config.php` auf `false` und lade die Datei erneut hoch. Das deaktiviert die Diagnose.

## Deine fünf Dateien

| Datei | Hier arbeitest du |
| --- | --- |
| `public/index.html` | Inhalt und Formulare |
| `public/style.css` | Gestaltung |
| `public/script.js` | Interaktion und API-Aufrufe |
| `public/api/notes.php` | PHP, Validierung und CRUD |
| `schema.sql` | Tabellen und Beziehungen |

Starte mit [einem Aufgabenplaner](https://auth.mmacodeclub.ch/rezepte#aufgaben). Änderungen in schema.sql musst du auch in der Datenbank ausführen. Pro Konto sind 100 Notizen mit je 500 Zeichen möglich. PHP prüft die Identität und filtert bei jeder Abfrage nach der bestätigten User-ID.

## Wenn etwas hakt

- **401** – Melde dich neu an und prüfe `public/api/.htaccess`. Eigene geschützte Endpunkte rufst du mit `mmaAuth.fetch()` auf.
- **403** – Prüfe Berechtigung und Projektadresse. Du bleibst angemeldet.
- **Dienst nicht erreichbar** – Versuche es später erneut. Bei unklarem Speicherstatus zuerst neu laden und den Eintrag prüfen.
- **Externe API blockiert** – Verwende normales `fetch()` und [erlaube die benötigte Quelle](https://auth.mmacodeclub.ch/rezepte#api). Schlüssel bleiben in PHP. Weitere Beispiele für [Kamera, Karten und Uploads](https://auth.mmacodeclub.ch/rezepte#medien).

[Optionales KI-Beispiel mit PHP](docs/ki.md) · [Bestehendes Projekt aktualisieren und Tests ausführen](docs/wartung.md)
