const fs = require('fs');
const path = require('path');
const readline = require('readline');

// CLI interface configuration
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Function to create folders and files
function createStructure(basePath, structure) {
    const lines = structure.trim().split('\n');
    const stack = [basePath]; // Stack storing paths for each depth level

    lines.forEach(line => {
        const trimmedLine = line.trim();
        if (!trimmedLine) return;

        const depth = (line.match(/^\t+/) || [''])[0].length; // Calculate depth based on tab count

        const currentPath = path.join(stack[depth], trimmedLine.replace(/\t/g, ''));

        // If the line contains a dot, treat it as a file
        if (trimmedLine.includes('.')) {
            fs.writeFileSync(currentPath, '', { flag: 'w' }); // Create an empty file
            console.log(`File created: ${currentPath}`);
        } else { // Otherwise treat it as a directory
            fs.mkdirSync(currentPath, { recursive: true });
            console.log(`Folder created: ${currentPath}`);
            if (stack[depth + 1]) stack[depth + 1] = currentPath;
            else stack.push(currentPath);
        }
    });
}

// User prompts
rl.question('Enter the path to the project root folder (e.g. C:/projects): ', (projectPath) => {
    rl.question('Enter the name of the project root folder: ', (projectName) => {
        const basePath = path.join(projectPath, projectName);

        if (!fs.existsSync(basePath)) {
            fs.mkdirSync(basePath, { recursive: true });
            console.log(`Project root folder created: ${basePath}`);
        }

        console.log('Paste the directory and file tree schema. Type "END" to finish:');

        let structure = '';

        // Read multiple lines until "END" is entered
        rl.on('line', (input) => {
            if (input.trim() === 'END') {
                try {
                    createStructure(basePath, structure);
                    console.log('✅ Project created successfully!');
                } catch (error) {
                    console.error('❌ An error occurred while creating the project:', error.message);
                }
                rl.close();
            } else {
                structure += input + '\n';
            }
        });
    });
});
