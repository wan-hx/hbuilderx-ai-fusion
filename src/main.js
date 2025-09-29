const hx = require("hbuilderx");

var google_main = require('./providers/Google/google_main.js');

/**
 * @description TextEditor
 */
async function get_selection_to_translation_replace(service_name = 'deepseek') {
    try {
        let activeEditor = await hx.window.getActiveTextEditor();
        let editor = activeEditor;
        let selection = editor.selection;
        let word = editor.document.getText(selection);
        console.error("[翻译前]", word);
        let translation_content = "";
        translation_content = await google_main(word);
        console.error("[翻译后]", translation_content);
        editor.edit(editBuilder => {
            editBuilder.replace(selection, translation_content.trimEnd());
        });
    } catch (error) {
        console.error("【错误】", error);
    }
}

module.exports = {
    get_selection_to_translation_replace
}
