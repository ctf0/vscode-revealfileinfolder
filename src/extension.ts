import * as vscode from 'vscode'

export function activate(context: vscode.ExtensionContext) {
    setContext(false)

    // current
    const editor = vscode.window.activeTextEditor

    if (editor && isAFile(editor)) {
        setContext(true)
    }

    vscode.window.onDidChangeActiveTextEditor((editor) => {
        setContext(false)

        if (editor && isAFile(editor)) {
            setContext(true)
        }
    })
}

function isAFile({document}: any) {
    return document.fileName.includes('/')
}

function setContext(val: any) {
    return vscode.commands.executeCommand('setContext', 'canRevealFile', val)
}

export function deactivate() {
}
