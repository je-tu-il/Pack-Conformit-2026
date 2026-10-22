#!/usr/bin/env python3
"""
Script d'envoi automatique de Cold Outreach pour MoneyTrain / Pixelthings
100% Python Standard Library (Aucun pip install requis)
Supporte l'API Resend et SMTP classique (Gmail, Brevo, etc.)
"""

import os
import sys
import csv
import time
import json
import smtplib
import urllib.request
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

# Support encodage Windows terminal
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')

# Chemins
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.dirname(SCRIPT_DIR)
ENV_PATH = os.path.join(ROOT_DIR, ".env")
LOG_PATH = os.path.join(SCRIPT_DIR, "campaign_sent.log")
CSV_PATH = os.path.join(SCRIPT_DIR, "leads.csv")
SAMPLE_CSV_PATH = os.path.join(SCRIPT_DIR, "leads.sample.csv")

def load_env():
    """Charge les variables d'environnement depuis .env manuellement sans dotenv."""
    env = {}
    if os.path.exists(ENV_PATH):
        with open(ENV_PATH, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    key, val = line.split("=", 1)
                    val = val.strip().strip('"').strip("'")
                    env[key.strip()] = val
    return env

def get_sent_emails():
    """Récupère les emails déjà contactés pour éviter les doublons."""
    if not os.path.exists(LOG_PATH):
        return set()
    with open(LOG_PATH, "r", encoding="utf-8") as f:
        return set(line.strip().lower() for line in f if line.strip())

def mark_email_sent(email):
    """Enregistre un email envoyé dans le fichier log."""
    with open(LOG_PATH, "a", encoding="utf-8") as f:
        f.write(f"{email.strip().lower()}\n")

def send_via_resend(api_key, from_email, to_email, subject, body_text):
    """Envoie un email via l'API officielle Resend (HTTPS natif)."""
    url = "https://api.resend.com/emails"
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json"
    }
    payload = {
        "from": from_email,
        "to": [to_email],
        "subject": subject,
        "text": body_text
    }
    req = urllib.request.Request(url, data=json.dumps(payload).encode("utf-8"), headers=headers, method="POST")
    with urllib.request.urlopen(req) as resp:
        return resp.status in (200, 201)

def send_via_smtp(host, port, user, password, from_email, to_email, subject, body_text):
    """Envoie un email via un serveur SMTP classique."""
    msg = MIMEMultipart()
    msg["From"] = from_email
    msg["To"] = to_email
    msg["Subject"] = subject
    msg.attach(MIMEText(body_text, "plain", "utf-8"))

    port = int(port or 587)
    if port == 465:
        with smtplib.SMTP_SSL(host, port) as server:
            server.login(user, password)
            server.send_message(msg)
    else:
        with smtplib.SMTP(host, port) as server:
            server.starttls()
            server.login(user, password)
            server.send_message(msg)
    return True

def main():
    dry_run = "--dry-run" in sys.argv
    env = load_env()

    sender_name = env.get("SENDER_NAME", "Pixelthings")
    sender_email = env.get("SENDER_EMAIL", "contact@pixelthings.fr")
    landing_url = env.get("LANDING_URL", "http://localhost:3000")
    resend_key = env.get("RESEND_API_KEY", "")
    smtp_host = env.get("SMTP_HOST", "")
    smtp_user = env.get("SMTP_USER", "")
    smtp_pass = env.get("SMTP_PASS", "")
    smtp_port = env.get("SMTP_PORT", "587")

    print("\n" + "=" * 60)
    print("🚀 MoneyTrain — Lanceur de Campagne Cold Email 2026")
    print("=" * 60)

    if dry_run:
        print("🔍 MODE SIMULATION ACTIF (--dry-run) : Aucun email ne sera réellement envoyé.\n")

    # Déterminer la source de leads
    target_csv = CSV_PATH if os.path.exists(CSV_PATH) else SAMPLE_CSV_PATH
    if target_csv == SAMPLE_CSV_PATH:
        print(f"⚠️  Attention : Fichier 'marketing/leads.csv' absent. Utilisation de l'exemple 'leads.sample.csv'.")
        print(f"👉 Pour envoyer à vos vrais prospects, créez 'marketing/leads.csv' avec vos contacts.\n")

    # Charger les leads
    leads = []
    with open(target_csv, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            leads.append(row)

    print(f"📋 {len(leads)} prospect(s) chargé(s) depuis {os.path.basename(target_csv)}.")
    already_sent = get_sent_emails()
    print(f"🛡️  {len(already_sent)} email(s) déjà contacté(s) dans l'historique.\n")

    # Gabarit Email 1
    subject_template = "{prenom}, question rapide sur tes factures 2026"
    body_template = """Bonjour {prenom},

Je me permets de te contacter car depuis le 1er septembre 2026, la réglementation sur la facturation a discrètement changé en France.

Beaucoup d'indépendants l'ignorent, mais 4 nouvelles mentions légales sont désormais obligatoires (notamment le numéro SIREN client vérifié et la catégorie d'opération LB/PS). L'absence de ces mentions expose à une amende de 15 € par facture et au blocage des paiements par les services comptables.

Pour t'éviter des heures de stress administratif, on a conçu un pack complet prêt à l'emploi (guide pratique, modèle de facture interactif avec calcul de TVA & validation SIREN, et scripts de relance) pour seulement 9,90 €.

Tu peux tester ton niveau de risque en 60 secondes sur notre simulateur gratuit ici :
👉 {landing_url}/audit-gratuit.html

Ou récupérer directement le pack clé en main :
👉 {landing_url}

Bonne journée et bon business,

{sender_name}
"""

    count_sent = 0
    for lead in leads:
        email = lead.get("email", "").strip()
        prenom = lead.get("prenom", "").strip() or "Bonjour"
        entreprise = lead.get("entreprise", "").strip()

        if not email or "@" not in email:
            continue

        if email.lower() in already_sent:
            print(f"⏭️  Ignoré (déjà envoyé) : {email}")
            continue

        subject = subject_template.format(prenom=prenom)
        body = body_template.format(
            prenom=prenom,
            entreprise=entreprise,
            landing_url=landing_url,
            sender_name=sender_name
        )

        print(f"\n📨 Envoi vers : {prenom} <{email}>")
        print(f"   Objet : {subject}")

        if dry_run:
            print("   [SIMULATION] Message préparé avec succès.")
            count_sent += 1
            continue

        # Envoi Réel
        success = False
        try:
            if resend_key and resend_key.startswith("re_"):
                success = send_via_resend(resend_key, sender_email, email, subject, body)
            elif smtp_host and smtp_user:
                success = send_via_smtp(smtp_host, smtp_port, smtp_user, smtp_pass, sender_email, email, subject, body)
            else:
                print("❌ ERREUR : Aucune clé d'envoi configurée dans .env (Renseignez RESEND_API_KEY ou SMTP_HOST).")
                print("   Lancez avec l'option --dry-run pour prévisualiser sans envoyer.")
                return

            if success:
                print(f"   ✅ Envoyé avec succès !")
                mark_email_sent(email)
                count_sent += 1
                time.sleep(5) # Pause anti-spam de 5 secondes entre chaque email
            else:
                print(f"   ❌ Échec d'envoi.")
        except Exception as e:
            print(f"   ❌ Erreur technique : {e}")

    print("\n" + "=" * 60)
    print(f"🏁 Terminé ! {count_sent} email(s) traité(s).")
    print("=" * 60 + "\n")

if __name__ == "__main__":
    main()
