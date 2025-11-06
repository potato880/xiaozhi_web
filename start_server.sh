#!/bin/bash

echo ""
echo "================================"
echo "  小智AI对话网页 - 本地服务器"
echo "================================"
echo ""
echo "正在启动本地服务器..."
echo "服务器地址: http://localhost:8000"
echo ""
echo "提示: 按 Ctrl+C 可以停止服务器"
echo ""
echo "================================"
echo ""

# 检查 Python 是否安装
if command -v python3 &> /dev/null; then
    echo "使用 Python3 启动服务器..."
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "使用 Python 启动服务器..."
    echo ""
    python -m http.server 8000
else
    echo "错误: 未检测到 Python"
    echo ""
    echo "请安装 Python 或使用以下方式启动:"
    echo "1. 安装 Python: https://www.python.org/"
    echo "2. 使用 Node.js: npx http-server -p 8000"
    echo "3. 使用 VS Code Live Server 扩展"
    echo ""
fi


