var hx = require("hbuilderx");
var path = require('path')
var fs = require('fs');

const regex_for_gitURL = /^(https?:\/\/|git@)([\w.-]+)(:[0-9]+)?(\/|:)([\w.-]+)\/([\w.-]+)(\.git)?$/;

// 克隆目录
var cfg_git_clone_wizard_path = '';

// 记忆当前填充
var cfg_git_clone_data = {};


/**
 * @description 校验表单输入
 */
function validate(formData, that) {
    let data = formData.UITest;
    let action = data.action;
    let UIFillData = data.cloneInfo;
    let { repo, branch, local_destination_path, username, password } = UIFillData;
    // console.log("action -->", action, UIFillData);

    if (action == "userInput" && (repo.length == 0 || /^\s+$/.test(repo)) ) {
        that.showError("请填写Git仓库地址");
        return;
    };
    return true;
};


async function openSettingsView(cloneParams={}, isSwitchSearchGithub=false) {
    hx.vue.defineComponent('UITest', path.join(path.dirname(__filename), "./settings_view/static.vue"));

    // 设置默认Git克隆目录
    // cfg_git_clone_wizard_path = getDefaultClonePath();

    if (JSON.stringify(cloneParams) != '{}') {
        cfg_git_clone_data = cloneParams;
    };
    // console.error("--->", cfg_git_clone_data);

    let form = await hx.window.showFormDialog({
        title: "AIFusion - 服务设置",
        submitButtonText: "确定(&S)",
        cancelButtonText: "取消(&C)",
        footer: "",
        width: 800,
        height: 520,
        showModal: false,
        validate: async function(formData) {
            this.showError("");
            return validate(formData, this)
        },
        formItems: [{
            "type": "vue:UITest",
            "name": "UITest",
            "value": {
                action: isSwitchSearchGithub ? 'search_github' : 'userInput',
                cloneInfo: cfg_git_clone_data,
                cacheRepoName: cfg_git_clone_data.repo ? cfg_git_clone_data.repo : ''
            }
        }]
    }).then( async (res) => {
        const cloneInfo = res.UITest.cloneInfo;
        // console.error("返回结果：", JSON.stringify(res));
        let result = await updateSettings(cloneInfo);
        console.error("[结果] ->", result);
    });
    return true;
};

/**
 * @description 开始克隆
 */
var isDisplayError;
async function updateSettings(info) {

};

module.exports = openSettingsView;
