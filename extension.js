const hx = require("hbuilderx");
const {
    get_selection_to_translation_replace
} = require('./src/main.js');

const openSettingsView = require("./src/settings/settings_view.js");

//该方法将在插件激活的时候调用
function activate(context) {
    let disposable_google = hx.commands.registerCommand('AIFusion.translationSelection', async () => {
        try {
            await get_selection_to_translation_replace('google');
        } catch (error) {
            console.error('[代码异常]', error)
        }
    });
    context.subscriptions.push(disposable_google);

    let disposable_settings = hx.commands.registerCommand('AIFusion.settings', async () => {
        try {
            await openSettingsView();
        } catch (error) {
            console.error('[代码异常]', error)
        }
    });
    context.subscriptions.push(disposable_settings);
};

//该方法将在插件禁用的时候调用（目前是在插件卸载的时候触发）
function deactivate() {

};

module.exports = {
    activate,
    deactivate
};
