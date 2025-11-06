// ==================== DeepSeek API 配置 ====================
/**
 * 小智AI - DeepSeek API 集成
 * 
 * 配置说明：
 * 1. 在下方 API_CONFIG 对象中填写您的 DeepSeek API 密钥
 * 2. 如需使用其他模型，可修改 model 字段
 * 3. 可根据需要调整 temperature、max_tokens 等参数
 * 
 * 获取 API 密钥：
 * 访问 DeepSeek 官网：https://platform.deepseek.com/
 * 注册账号后在控制台获取 API Key
 */

const API_CONFIG = {
    // ⚠️ API 密钥从用户配置中读取（保存在浏览器本地）
    // ⚠️ 请在此处填写您的 DeepSeek API 密钥
    //apiKey: 'sk-42cd8cac077c4851a71afbb9b1536cc5', // 替换为您的实际 API 密钥
    get apiKey() {
        return localStorage.getItem('xiaozhi_api_key') || '';
    },
    set apiKey(value) {
        localStorage.setItem('xiaozhi_api_key', value);
    },
    
    // API 端点
    apiEndpoint: 'https://api.deepseek.com/v1/chat/completions',
    
    // 模型配置
    model: 'deepseek-chat', // 可选: deepseek-chat, deepseek-coder
    
    // 生成参数
    temperature: 0.7,        // 控制回复的随机性 (0-2)
    max_tokens: 2000,        // 最大生成的 token 数量
    top_p: 0.9,             // 核采样参数
    frequency_penalty: 0,    // 频率惩罚 (-2 到 2)
    presence_penalty: 0,     // 存在惩罚 (-2 到 2)
    
    // 超时设置（毫秒）
    timeout: 30000
};

// ==================== 系统提示词 ====================
const SYSTEM_PROMPT = `你是小智AI，一个友好、专业的智能助手。你的任务是：
1. 以友善、专业的态度回答用户的问题
2. 提供准确、有帮助的信息
3. 如果不确定答案，请诚实告知用户
4. 保持回答简洁明了，避免冗长
5. 使用中文与用户交流`;

// ==================== API 调用主函数 ====================
/**
 * 发送消息到 AI 并获取回复
 * @param {string} userMessage - 用户输入的消息
 * @returns {Promise<string>} AI 的回复文本
 */
async function sendMessageToAI(userMessage) {
    // 检查 API 密钥是否已配置
    if (!API_CONFIG.apiKey || API_CONFIG.apiKey.trim() === '') {
        throw new Error('API_KEY_NOT_CONFIGURED');
    }
    
    try {
        // 构建请求数据
        const requestData = {
            model: API_CONFIG.model,
            messages: [
                {
                    role: 'system',
                    content: SYSTEM_PROMPT
                },
                {
                    role: 'user',
                    content: userMessage
                }
            ],
            temperature: API_CONFIG.temperature,
            max_tokens: API_CONFIG.max_tokens,
            top_p: API_CONFIG.top_p,
            frequency_penalty: API_CONFIG.frequency_penalty,
            presence_penalty: API_CONFIG.presence_penalty,
            stream: false // 设置为 true 可启用流式响应
        };
        
        // 发送 API 请求
        const response = await fetch(API_CONFIG.apiEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_CONFIG.apiKey}`
            },
            body: JSON.stringify(requestData),
            signal: AbortSignal.timeout(API_CONFIG.timeout)
        });
        
        // 检查响应状态
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(`API 请求失败: ${response.status} - ${errorData.error?.message || response.statusText}`);
        }
        
        // 解析响应
        const data = await response.json();
        
        // 提取 AI 回复
        if (data.choices && data.choices.length > 0) {
            const aiMessage = data.choices[0].message.content;
            return aiMessage;
        } else {
            throw new Error('API 返回的数据格式不正确');
        }
        
    } catch (error) {
        console.error('API 调用错误:', error);
        
        // 错误处理
        if (error.name === 'AbortError') {
            throw new Error('请求超时，请稍后再试');
        } else if (error.message.includes('Failed to fetch')) {
            throw new Error('网络连接失败，请检查网络设置');
        } else {
            throw error;
        }
    }
}

// ==================== 流式响应处理（高级功能） ====================
/**
 * 使用流式响应发送消息（实时显示 AI 回复）
 * @param {string} userMessage - 用户输入的消息
 * @param {Function} onChunk - 接收到每个文本片段时的回调函数
 * @returns {Promise<string>} 完整的 AI 回复文本
 */
async function sendMessageToAIStream(userMessage, onChunk) {
    if (!API_CONFIG.apiKey || API_CONFIG.apiKey === 'YOUR_DEEPSEEK_API_KEY_HERE') {
        throw new Error('API 密钥未配置');
    }
    
    try {
        const requestData = {
            model: API_CONFIG.model,
            messages: [
                {
                    role: 'system',
                    content: SYSTEM_PROMPT
                },
                {
                    role: 'user',
                    content: userMessage
                }
            ],
            temperature: API_CONFIG.temperature,
            max_tokens: API_CONFIG.max_tokens,
            stream: true // 启用流式响应
        };
        
        const response = await fetch(API_CONFIG.apiEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_CONFIG.apiKey}`
            },
            body: JSON.stringify(requestData)
        });
        
        if (!response.ok) {
            throw new Error(`API 请求失败: ${response.status}`);
        }
        
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullText = '';
        
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            
            const chunk = decoder.decode(value);
            const lines = chunk.split('\n').filter(line => line.trim() !== '');
            
            for (const line of lines) {
                if (line.startsWith('data: ')) {
                    const data = line.slice(6);
                    if (data === '[DONE]') continue;
                    
                    try {
                        const parsed = JSON.parse(data);
                        const content = parsed.choices[0]?.delta?.content;
                        if (content) {
                            fullText += content;
                            if (onChunk) {
                                onChunk(content);
                            }
                        }
                    } catch (e) {
                        console.error('解析流数据失败:', e);
                    }
                }
            }
        }
        
        return fullText;
        
    } catch (error) {
        console.error('流式 API 调用错误:', error);
        throw error;
    }
}

// ==================== 模拟 API 响应（用于测试） ====================
/**
 * 模拟 AI 响应，用于在未配置 API 时测试界面
 * @param {string} userMessage - 用户输入的消息
 * @returns {Promise<string>} 模拟的 AI 回复
 */
async function mockAIResponse(userMessage) {
    // 模拟网络延迟
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
    
    // 预设的回复模板
    const responses = [
        `我理解您说的"${userMessage.substring(0, 20)}..."。这是一个很有趣的问题！`,
        `关于"${userMessage.substring(0, 20)}..."，让我为您详细解答。`,
        `您提到的问题非常好。针对"${userMessage.substring(0, 20)}..."，我的建议是...`,
        `感谢您的提问。关于"${userMessage.substring(0, 20)}..."这个话题，我认为...`
    ];
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    return `${randomResponse}\n\n⚠️ 这是一个模拟回复。请在 js/api.js 中配置 DeepSeek API 密钥以获得真实的 AI 响应。`;
}

// ==================== 会话历史管理（可选） ====================
/**
 * 带上下文的对话功能
 * 可以记住之前的对话内容，实现连续对话
 */
class ConversationManager {
    constructor() {
        this.messages = [
            {
                role: 'system',
                content: SYSTEM_PROMPT
            }
        ];
    }
    
    addUserMessage(content) {
        this.messages.push({
            role: 'user',
            content: content
        });
    }
    
    addAssistantMessage(content) {
        this.messages.push({
            role: 'assistant',
            content: content
        });
    }
    
    async sendMessage(userMessage) {
        this.addUserMessage(userMessage);
        
        const requestData = {
            model: API_CONFIG.model,
            messages: this.messages,
            temperature: API_CONFIG.temperature,
            max_tokens: API_CONFIG.max_tokens,
            top_p: API_CONFIG.top_p
        };
        
        const response = await fetch(API_CONFIG.apiEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_CONFIG.apiKey}`
            },
            body: JSON.stringify(requestData)
        });
        
        if (!response.ok) {
            throw new Error(`API 请求失败: ${response.status}`);
        }
        
        const data = await response.json();
        const aiMessage = data.choices[0].message.content;
        
        this.addAssistantMessage(aiMessage);
        
        return aiMessage;
    }
    
    clearHistory() {
        this.messages = [
            {
                role: 'system',
                content: SYSTEM_PROMPT
            }
        ];
    }
}

// ==================== 导出函数 ====================
// 这些函数可以在 main.js 中使用

// 创建全局会话管理器实例（可选）
window.conversationManager = new ConversationManager();

// ==================== 使用示例 ====================
/**
 * 基本使用:
 * 
 * const response = await sendMessageToAI("你好");
 * console.log(response);
 * 
 * 流式响应使用:
 * 
 * await sendMessageToAIStream("你好", (chunk) => {
 *     console.log("收到片段:", chunk);
 * });
 * 
 * 带上下文对话:
 * 
 * const manager = new ConversationManager();
 * const response1 = await manager.sendMessage("我叫小明");
 * const response2 = await manager.sendMessage("我叫什么名字？");
 */

