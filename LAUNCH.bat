@echo off
title MoneyTrain - Conformite Facturation 2026
chcp 65001 >nul
cls

echo ========================================================
echo   🚀 MONEYTRAIN — PLATEFORME & SAAS FACTURATION 2026
echo ========================================================
echo.
echo [1/3] Ouverture de la Landing Page (9,90 EUR)...
start "" http://localhost:3000

echo [2/3] Application SaaS ConformiFacture ($10/mois) prete sur :
echo       http://localhost:3000/app.html
echo.
echo [3/3] Demarrage du serveur HTTP natif...
echo.
echo Pour fermer le serveur, fermez simplement cette fenetre.
echo.

node funnel/server.js

pause
