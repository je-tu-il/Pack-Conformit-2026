@echo off
title MoneyTrain - Campagne Cold Outreach 2026
chcp 65001 >nul
cls

echo ========================================================
echo   📨 ENVOI AUTOMATIQUE DES EMAILS PROSPECTS
echo ========================================================
echo.
echo Voulez-vous lancer en mode SIMULATION d'abord ?
echo [1] Mode SIMULATION (Recommandé pour tester sans envoyer de vrais emails)
echo [2] Mode ENVOI RÉEL (Utilise votre clé Resend ou SMTP dans .env)
echo.

set /p choice="Votre choix (1 ou 2) : "

if "%choice%"=="1" (
    echo.
    echo Lancement de la simulation...
    python marketing/send_campaign.py --dry-run
) else (
    echo.
    echo Lancement de l'envoi réel...
    python marketing/send_campaign.py
)

echo.
pause
