// ==================== DOM 元素 ====================
const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const officialWebBtn = document.getElementById('officialWebBtn');
const loadingIndicator = document.getElementById('loadingIndicator');
const settingsModal = document.getElementById('settingsModal');
const settingsBtn = document.getElementById('settingsBtn');
const settingsModalClose = document.getElementById('settingsModalClose');
const apiKeyInput = document.getElementById('apiKeyInput');
const saveApiKeyBtn = document.getElementById('saveApiKeyBtn');
const testApiBtn = document.getElementById('testApiBtn');
const toggleApiKeyBtn = document.getElementById('toggleApiKeyBtn');
const apiKeyStatus = document.getElementById('apiKeyStatus');

// ==================== 配置 ====================
const CONFIG = {
    // 用户可以在这里填写官网地址
    officialWebUrl: 'https://xiaozhi.me/', // 请修改为您的小智控制官网地址
    maxMessageLength: 2000,
    typingSpeed: 30, // 打字动画速度（毫秒/字符）
    saveHistory: true, // 是否保存聊天历史
    maxHistoryMessages: 50 // 最大保存的历史消息数量
};

// ==================== 全局状态 ====================
let isProcessing = false;
let chatHistory = [];

// ==================== 初始化 ====================
function init() {
    // 检查 API 密钥是否已配置
    checkApiKeyStatus();
    
    // 加载聊天历史
    loadChatHistory();
    
    // 绑定事件监听器
    sendBtn.addEventListener('click', handleSendMessage);
    messageInput.addEventListener('keydown', handleInputKeydown);
    messageInput.addEventListener('input', handleInputResize);
    officialWebBtn.addEventListener('click', handleOfficialWebClick);
    
    // 设置模态框事件
    settingsBtn.addEventListener('click', showSettingsModal);
    settingsModalClose.addEventListener('click', closeSettingsModal);
    saveApiKeyBtn.addEventListener('click', saveApiKey);
    testApiBtn.addEventListener('click', testApiConnection);
    toggleApiKeyBtn.addEventListener('click', toggleApiKeyVisibility);
    
    // 点击模态框外部关闭
    settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) {
            closeSettingsModal();
        }
    });
    
    // 聚焦输入框
    messageInput.focus();
    
    console.log('小智AI对话系统已初始化');
}

// ==================== 消息发送处理 ====================
async function handleSendMessage() {
    const message = messageInput.value.trim();
    
    // 验证消息
    if (!message) {
        return;
    }
    
    if (message.length > CONFIG.maxMessageLength) {
        showNotification(`消息长度不能超过 ${CONFIG.maxMessageLength} 字符`);
        return;
    }
    
    if (isProcessing) {
        return;
    }
    
    // 清空输入框
    messageInput.value = '';
    messageInput.style.height = 'auto';
    
    // 添加用户消息
    addMessage(message, 'user');
    
    // 禁用输入
    setProcessing(true);
    
    // 显示加载动画
    showLoading();
    
    try {
        // 调用 API（来自 api.js）
        const response = await sendMessageToAI(message);
        
        // 隐藏加载动画
        hideLoading();
        
        // 添加 AI 回复（带打字动画）
        await addMessageWithTyping(response, 'ai');
        
    } catch (error) {
        console.error('发送消息失败:', error);
        hideLoading();
        
        // 显示错误消息
        let errorMessage = '抱歉，处理您的请求时出现了错误。';
        
        if (error.message === 'API_KEY_NOT_CONFIGURED') {
            errorMessage = '请先配置 API 密钥才能使用对话功能。点击右上角⚙️设置按钮进行配置。';
            setTimeout(() => showSettingsModal(), 500);
        } else if (error.message.includes('API')) {
            errorMessage = 'API 调用失败，请检查密钥是否正确或网络连接。';
        }
        
        addMessage(errorMessage, 'ai');
    } finally {
        setProcessing(false);
        messageInput.focus();
    }
}

// ==================== 输入框处理 ====================
function handleInputKeydown(e) {
    // Enter 发送，Shift+Enter 换行
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
    }
}

function handleInputResize() {
    messageInput.style.height = 'auto';
    messageInput.style.height = messageInput.scrollHeight + 'px';
}

// ==================== 消息显示 ====================
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const avatarDiv = document.createElement('div');
    avatarDiv.className = `message-avatar ${sender}-avatar`;
    avatarDiv.innerHTML = sender === 'user' 
    ? '<img src="assets/potato.png" alt="用户" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">' 
    : '<img src="assets/xiaozhi.png" alt="AI" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">';
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const textDiv = document.createElement('div');
    textDiv.className = 'message-text';
    textDiv.textContent = text;
    
    contentDiv.appendChild(textDiv);
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
    
    // 保存到历史记录
    const messageData = {
        text: text,
        sender: sender,
        timestamp: Date.now()
    };
    chatHistory.push(messageData);
    
    // 保存到本地存储
    if (CONFIG.saveHistory) {
        saveChatHistory();
    }
    
    return messageDiv;
}

// ==================== 打字动画效果 ====================
async function addMessageWithTyping(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const avatarDiv = document.createElement('div');
    avatarDiv.className = `message-avatar ${sender}-avatar`;
    avatarDiv.innerHTML = sender === 'user' 
        ? '<img src="assets/potato.png" alt="用户" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">' 
        : '<img src="assets/xiaozhi.png" alt="AI" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const textDiv = document.createElement('div');
    textDiv.className = 'message-text';
    
    contentDiv.appendChild(textDiv);
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
    
    // 打字动画
    let currentText = '';
    for (let i = 0; i < text.length; i++) {
        currentText += text[i];
        textDiv.textContent = currentText;
        scrollToBottom();
        await sleep(CONFIG.typingSpeed);
    }
    
    // 保存到历史记录
    const messageData = {
        text: text,
        sender: sender,
        timestamp: Date.now()
    };
    chatHistory.push(messageData);
    
    if (CONFIG.saveHistory) {
        saveChatHistory();
    }
}

// ==================== 官网跳转 ====================
function handleOfficialWebClick() {
    if (CONFIG.officialWebUrl) {
        window.open(CONFIG.officialWebUrl, '_blank');
    } else {
        showNotification('请在 js/main.js 中配置官网地址');
    }
}

// ==================== 加载动画 ====================
function showLoading() {
    loadingIndicator.style.display = 'block';
}

function hideLoading() {
    loadingIndicator.style.display = 'none';
}

// ==================== 处理状态 ====================
function setProcessing(processing) {
    isProcessing = processing;
    sendBtn.disabled = processing;
    messageInput.disabled = processing;
    
    if (processing) {
        sendBtn.style.opacity = '0.5';
        messageInput.style.opacity = '0.7';
    } else {
        sendBtn.style.opacity = '1';
        messageInput.style.opacity = '1';
    }
}

// ==================== 模态框 ====================
function showConfigModal() {
    if (configModal) {
        configModal.style.display = 'flex';
    }
}

function closeModal() {
    if (configModal) {
        configModal.style.display = 'none';
    }
}

// ==================== 通知提示 ====================
function showNotification(message) {
    // 简单的控制台提示，可以扩展为更好的 UI 通知
    console.warn(message);
    alert(message);
}

// ==================== 聊天历史管理 ====================
function saveChatHistory() {
    try {
        // 只保存最近的消息
        const historyToSave = chatHistory.slice(-CONFIG.maxHistoryMessages);
        localStorage.setItem('xiaozhi_chat_history', JSON.stringify(historyToSave));
    } catch (error) {
        console.error('保存聊天历史失败:', error);
    }
}

function loadChatHistory() {
    try {
        const saved = localStorage.getItem('xiaozhi_chat_history');
        if (saved) {
            chatHistory = JSON.parse(saved);
            
            // 恢复历史消息（不包括欢迎消息）
            chatHistory.forEach(msg => {
                if (msg.sender && msg.text) {
                    const messageDiv = document.createElement('div');
                    messageDiv.className = `message ${msg.sender}-message`;
                    
                    const avatarDiv = document.createElement('div');
                    avatarDiv.className = `message-avatar ${msg.sender}-avatar`;
                    avatarDiv.innerHTML = msg.sender === 'user' 
                        ? '<img src="assets/potato.png" alt="用户" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">' 
                        : '<img src="assets/xiaozhi.png" alt="AI" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">';
                    
                    const contentDiv = document.createElement('div');
                    contentDiv.className = 'message-content';
                    
                    const textDiv = document.createElement('div');
                    textDiv.className = 'message-text';
                    textDiv.textContent = msg.text;
                    
                    contentDiv.appendChild(textDiv);
                    messageDiv.appendChild(avatarDiv);
                    messageDiv.appendChild(contentDiv);
                    
                    chatMessages.appendChild(messageDiv);
                }
            });
            
            if (chatHistory.length > 0) {
                scrollToBottom();
            }
        }
    } catch (error) {
        console.error('加载聊天历史失败:', error);
        chatHistory = [];
    }
}

function clearChatHistory() {
    chatHistory = [];
    localStorage.removeItem('xiaozhi_chat_history');
    
    // 清空消息显示（保留欢迎消息）
    const messages = chatMessages.querySelectorAll('.message:not(.welcome-message)');
    messages.forEach(msg => msg.remove());
}

// ==================== API 密钥设置相关 ====================
function checkApiKeyStatus() {
    const apiKey = localStorage.getItem('xiaozhi_api_key');
    if (!apiKey || apiKey.trim() === '') {
        // 首次访问，提示配置 API 密钥
        setTimeout(() => {
            showSettingsModal();
        }, 1000);
    }
}

function showSettingsModal() {
    // 加载当前保存的密钥（显示前几位和后几位）
    const currentKey = localStorage.getItem('xiaozhi_api_key') || '';
    if (currentKey) {
        apiKeyInput.value = currentKey;
    }
    settingsModal.style.display = 'flex';
    apiKeyInput.focus();
}

function closeSettingsModal() {
    settingsModal.style.display = 'none';
    hideApiKeyStatus();
}

function saveApiKey() {
    const apiKey = apiKeyInput.value.trim();
    
    if (!apiKey) {
        showApiKeyStatus('请输入 API 密钥', 'error');
        return;
    }
    
    if (!apiKey.startsWith('sk-')) {
        showApiKeyStatus('API 密钥格式不正确，应该以 sk- 开头', 'error');
        return;
    }
    
    // 保存到 localStorage
    localStorage.setItem('xiaozhi_api_key', apiKey);
    API_CONFIG.apiKey = apiKey;
    
    showApiKeyStatus('✅ API 密钥已保存成功！', 'success');
    
    setTimeout(() => {
        closeSettingsModal();
    }, 1500);
}

async function testApiConnection() {
    const apiKey = apiKeyInput.value.trim();
    
    if (!apiKey) {
        showApiKeyStatus('请先输入 API 密钥', 'error');
        return;
    }
    
    showApiKeyStatus('🔄 正在测试连接...', 'loading');
    testApiBtn.disabled = true;
    
    try {
        // 临时保存密钥进行测试
        const originalKey = localStorage.getItem('xiaozhi_api_key');
        localStorage.setItem('xiaozhi_api_key', apiKey);
        
        // 发送测试请求
        const response = await sendMessageToAI('你好');
        
        // 恢复原密钥（如果测试失败）
        if (originalKey) {
            localStorage.setItem('xiaozhi_api_key', originalKey);
        }
        
        if (response) {
            showApiKeyStatus('✅ 连接成功！API 密钥有效', 'success');
        }
    } catch (error) {
        console.error('测试失败:', error);
        showApiKeyStatus('❌ 连接失败：' + (error.message || '请检查密钥是否正确'), 'error');
        
        // 恢复原密钥
        const originalKey = localStorage.getItem('xiaozhi_api_key');
        if (originalKey) {
            localStorage.setItem('xiaozhi_api_key', originalKey);
        }
    } finally {
        testApiBtn.disabled = false;
    }
}

function toggleApiKeyVisibility() {
    const type = apiKeyInput.type === 'password' ? 'text' : 'password';
    apiKeyInput.type = type;
}

function showApiKeyStatus(message, type) {
    apiKeyStatus.textContent = message;
    apiKeyStatus.className = 'api-key-status ' + type;
    apiKeyStatus.style.display = 'block';
}

function hideApiKeyStatus() {
    apiKeyStatus.style.display = 'none';
}

// ==================== 工具函数 ====================
function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ==================== 导出函数供其他脚本使用 ====================
window.xiaozhi = {
    addMessage,
    clearChatHistory,
    showNotification
};

// ==================== 页面加载完成后初始化 ====================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

