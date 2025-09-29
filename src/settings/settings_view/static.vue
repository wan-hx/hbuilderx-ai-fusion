<template>
    <q-scroll-view layout='vbox' id="scrollView">
        <q-view layout="hbox" style="margin-top: 6px;">
            <q-label text="AI服务厂商" id="labelView"></q-label>
            <q-combox
                :items='providersList'
                :currentIndex='providersIndex'
                :currentText='providersName'
                :stretch-factor='1'
                accessibleName="AI Serice Provider Name"
                placeholderText=""
                @currentTextChanged="el_set"
                style="font-size: 12px;"></q-combox>
            <q-view horizontal-size-policy="ShrinkFlag"></q-view>
        </q-view>

        <q-view layout='hbox'>
            <q-label text="API Key" id="labelView"></q-label>
            <q-input :text='API_KEY'
                id="elInput" accessibleName="API_KEY"
                @textChanged="el_set" placeholderText="必填">
            </q-input>
        </q-view>

        <q-view layout='hbox'>
            <q-label text="代理" id="labelView"></q-label>
            <q-input :text='ProxyAgent'
                id="elInput" accessibleName="ProxyAgent"
                @textChanged="el_set" placeholderText="代理地址, 比如http://127.0.0.1:7890">
            </q-input>
        </q-view>

      <!--  <q-view layout='hbox' style="margin-top: 6px;">
            <q-view layout="vbox" layout-spacing="10">
                <q-view layout="hbox">
                    <q-label id="Tips" text="1. 基于 SSH 协议的 Git clone，需要先配置好账户/仓库的SSH公钥。"></q-label>
                    <q-button id="TipsBtn" text="一键生成配置SSH KEY"></q-button>
                    <q-view horizontal-size-policy='Expanding'></q-view>
                </q-view>
            </q-view>
        </q-view> -->

        <!-- vertical-size-policy 垂直填充 -->
        <q-view vertical-size-policy="Expanding"></q-view>

    </q-scroll-view>
</template>

<script>
    const hx = require('hbuilderx');

    export default {
        data() {
            return {
                providersList: ["Google-Gemini"],
                providersIndex: 0,
                providersName: "",
                API_KEY: ""
            }
        },

        created() {
        },

        methods: {
            async el_set(e) {
                let accessibleName = e.target.accessibleName;
            }
        },
    }
</script>

<style>
    * {
        background: transparent;
        padding: 0;
        border: none;
    }

    #scrollView {
        width: 100%;
        /* justify-content: start; */
    }

    #labelView {
        min-width: 70px;
        text-align: center;
    }

    #elInput {
        border: none;
        height: 30px;
        border-bottom: 1px solid #d6d6d6;
        outline: none;
        /* color: #000; */
        font-size: 12px;
        margin-right: 10px;
    }

    #elInput:focus {
        background: transparent;
        border-color: #43c45b;
    }

    #elRadio::indicator::unchecked {
        image: url(:/hxui/resource/rdbt.png);
    }

    #elRadio::indicator::unchecked:hover {
        image: url(:/hxui/resource/rdbt-hover.png);
    }

    #elRadio::indicator::checked {
        image: url(:/hxui/resource/rdbt-checked.png);
    }

    #elStandButton {
        border: 1px solid #00b142;
        background-color: #f9fffa;
        border-radius: 2px;
        color: #00b142;
        padding: 3px 8px;
        width: 55px;
        margin-right: 10px;
    }

    #elStandButton:pressed {
        background: #E1F0E1;
        border-color: #00b142;
    }

    #Tips {
       font-size: 12px;
       color: #606266;
    }

    #TipsBtn {
        font-size: 12px;
        color: #58ba72;
        text-decoration: underline;
        /* margin-top: -3px; */
    }

    QComboBox {
        height: 30px;
        background: #FFFEFA;
        border: none;
        border-bottom: 1px solid #d6d6d6;
        outline: none;
    }

    QComboBox:hover,
    QComboBox:focus {
        border-bottom: 1px solid #43C45B;
    }

    QComboBox::down-arrow {
        image: url(:/login/icons/down-arrow-fill.png);
    }

    QComboBox::drop-down {
        subcontrol-position: top right;
        width: 32px;
        border: none;
    }

    QComboBox QAbstractItemView {
        background: #FFFEFA;
        color: #405E42;
        selection-color: #405E42;
    }

    QComboBox QAbstractItemView::item {
        min-height: 26px;
        background: #FFFEFA;
        border-left: 1px solid #e5e5e5;
        border-right: 1px solid #e5e5e5;
        border-bottom: 1px solid #e5e5e5;
    }

    QComboBox QAbstractItemView::item:hover,
    QComboBox QAbstractItemView::item:selected {
        background: #FAFFFA;
    }

    #msg_error {
        color: darkred;
        font-size: 12px;
    }

    #GithubListView {
        background: #FFFEFA;
        border: 1px solid #e5e5e5;
        border-radius: 3px;
        margin: 10px 10px 0px 80px;
        min-height: 130px;
    }

    #GithubListView::item {
        padding: 5px;
    }

    #GithubListView::item:selected, #list::item:hover {
      background-color: transparent;
    }
</style>
