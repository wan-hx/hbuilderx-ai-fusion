const {
    setGlobalDispatcher,
    ProxyAgent
} = require('undici');
const {
    GoogleGenerativeAI
} = require("@google/generative-ai");

// Set up the proxy agent
const proxyAgent = new ProxyAgent('http://127.0.0.1:7890'); // Use your proxy address
setGlobalDispatcher(proxyAgent);

// Initialize the Google AI client. It will automatically use the global dispatcher.
const genAI = new GoogleGenerativeAI("AIzaSyDX6tCyndjgI1xbSVEl9xs1IDqfb-Eg2W4");

async function google_main(send_content) {
    const model = genAI.getGenerativeModel({
        model: "gemini-2.0-flash"
    });
    const prompt = `你是一名专业的计算机翻译人员，需要将用户提供的中文内容准确、流畅地翻译成英文。保持专业术语的准确性，同时确保英文表达自然符合目标语言习惯。示例：[修复 关闭vue引用文件后，引用位置报错 ], 翻译内容: [Fixed error at the reference location after closing the referenced Vue file.]

  需要翻译的内容: [${send_content}]
  `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    return text;
}

module.exports = google_main;
