const fs = require('fs');
const path = require('path');
const readline = require('readline');

// CLI interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Display instructions
console.log(`
📁 Project Structure Creator
====================================
This program creates a directory and file structure based on a tree schema.
Available modes:
1 - Create project from scratch (overwrites existing files)
2 - Add layer (does not overwrite files and directories, skips existing ones)

Example structure:
newsletter-app/
\tpublic/
\t\tindex.html
\t\tscript.js
\tsubscribers.json
\tserver.js
\tpackage.json

Paste the structure after providing the path. Type "END" to finish.
`);

rl.question('Select mode (1 or 2): ', (mode) => {
    if (mode !== '1' && mode !== '2') {
        console.log('❌ Invalid selection. Program terminated.');
        rl.close();
        return;
    }

    rl.question('Enter the path to the project root folder (e.g. C:/projects): ', (projectPath) => {
        rl.question('Enter the name of the project root folder: ', (projectName) => {
            const basePath = path.join(projectPath, projectName);

            if (!fs.existsSync(basePath)) {
                fs.mkdirSync(basePath, { recursive: true });
                console.log(`📂 Project root folder created: ${basePath}`);
            }

            console.log('\n🧱 Paste the directory and file tree structure. Type "END" to finish:');
            let structure = '';

            rl.on('line', (input) => {
                if (input.trim() === 'END') {
                    try {
                        if (mode === '1') {
                            createStructureOverwrite(basePath, structure);
                        } else {
                            createStructureAppend(basePath, structure);
                        }
                        console.log('✅ Project structure has been processed.');
                    } catch (error) {
                        console.error('❌ Error:', error.message);
                    }
                    rl.close();
                } else {
                    structure += input + '\n';
                }
            });
        });
    });
});

// Mode 1 – Creates files and directories from scratch, overwrites files
function createStructureOverwrite(basePath, structure) {
    const lines = structure.trim().split('\n');
    const stack = [basePath];

    lines.forEach(line => {
        const trimmed = line.trim();
        if (!trimmed) return;

        const depth = (line.match(/^\t+/) || [''])[0].length;
        const name = trimmed.replace(/\t/g, '');
        const currentPath = path.join(stack[depth], name);

        if (trimmed.includes('.')) {
            fs.writeFileSync(currentPath, ''); // Overwrites
            console.log(`📝 File created (or overwritten): ${currentPath}`);
        } else {
            fs.mkdirSync(currentPath, { recursive: true });
            console.log(`📁 Folder created: ${currentPath}`);
            stack[depth + 1] = currentPath;
        }
    });
}

// Mode 2 – Adds layer, skips existing files and directories
function createStructureAppend(basePath, structure) {
    const lines = structure.trim().split('\n');
    const stack = [basePath];

    lines.forEach(line => {
        const trimmed = line.trim();
        if (!trimmed) return;

        const depth = (line.match(/^\t+/) || [''])[0].length;
        const name = trimmed.replace(/\t/g, '');
        const currentPath = path.join(stack[depth], name);

        if (trimmed.includes('.')) {
            if (!fs.existsSync(currentPath)) {
                fs.writeFileSync(currentPath, '');
                console.log(`🆕 File created: ${currentPath}`);
            } else {
                console.log(`⏭️ File skipped (already exists): ${currentPath}`);
            }
        } else {
            if (!fs.existsSync(currentPath)) {
                fs.mkdirSync(currentPath, { recursive: true });
                console.log(`📂 Folder created: ${currentPath}`);
            } else {
                console.log(`⏭️ Folder skipped (already exists): ${currentPath}`);
            }
            stack[depth + 1] = currentPath;
        }
    });
}
