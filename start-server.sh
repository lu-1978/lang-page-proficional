#!/bin/bash

# ========================================
# Digital Blog - Script de Inicialização
# ========================================
# Este script ajuda a iniciar o desenvolvimento local do Digital Blog

echo "🚀 Bem-vindo ao Digital Blog!"
echo "================================"
echo ""

# Verificar se Python está instalado
if command -v python3 &> /dev/null; then
    echo "✅ Python 3 encontrado"
    echo ""
    echo "🌐 Iniciando servidor local..."
    echo "📱 Acesse: http://localhost:8000"
    echo ""
    echo "Pressione Ctrl+C para parar o servidor"
    echo "================================"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✅ Python encontrado"
    echo ""
    echo "🌐 Iniciando servidor local..."
    echo "📱 Acesse: http://localhost:8000"
    echo ""
    echo "Pressione Ctrl+C para parar o servidor"
    echo "================================"
    echo ""
    python -m SimpleHTTPServer 8000
else
    echo "❌ Python não encontrado"
    echo ""
    echo "Opções alternativas:"
    echo "1. Instale Python: https://www.python.org"
    echo "2. Use Node.js: npx http-server"
    echo "3. Abra index.html diretamente no navegador"
fi
