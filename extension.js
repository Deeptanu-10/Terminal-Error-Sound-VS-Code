const vscode = require('vscode');
const path = require('path');
const os = require('os');
const { exec } = require('child_process');
let lastPlayed = 0;
 
function activate(context) {
    console.log("🟢 Nico Robin extension ACTIVATED");
    vscode.window.onDidEndTerminalShellExecution(event => {
        console.log("📦 Terminal command detected");
        const exitCode = event.execution.exitCode;
        console.log("🔢 Exit Code:", exitCode);
        console.log("event.exitCode:", event.exitCode);
        console.log("event.execution.exitCode:", event.execution.exitCode);
        if (event.exitCode !== 0) {
            console.log("❌ Command FAILED");
            const now = Date.now();
            // Prevent sound spam (1.5 second debounce)
            if (now - lastPlayed > 1500) {
                lastPlayed = now; 
                playSound(context);
            } else {
                console.log("⏳ Debounced (too soon)");
            }
        } else {
            console.log("✅ Command SUCCEEDED");
        }
    });
    console.log("🟢 Nico Robin ready and listening...");
}
 
function playSound(context) {
    const soundPath = path.join(
        context.extensionPath,
        'media',
        'error.wav'   // MUST be real WAV file
    );
    console.log("🔊 Playing sound:", soundPath);
    const platform = os.platform();
    let command;
 
    if (platform === 'win32') {
        const safePath = soundPath.replace(/\\/g, '\\\\');
        command = `powershell -c (New-Object Media.SoundPlayer '${safePath}').PlaySync();`;
    } 
    else if (platform === 'darwin') {
        command = `afplay "${soundPath}"`;
    } 
    else if (platform === 'linux') {
        command = `aplay "${soundPath}"`;
    } 
    else {
        console.log("⚠ Unsupported OS:", platform);
        return;
    }
 
    exec(command, (error) => {
        if (error) {
            console.log("❌ Sound play error:", error);
        } else {
            console.log("🎵 Sound played successfully");
        }
    });
}
 
function deactivate() {
    console.log("🔴 Nico Robin extension DEACTIVATED");
}
 
module.exports = {
    activate,
    deactivate
};
 