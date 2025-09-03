const fs = require("fs").promises;
const path = require("path");

async function addRepo(filePath) {
  const repoPath = path.resolve(process.cwd(), ".apnaGit");
  const stagedPath = path.join(repoPath, "staged");
  try {
    await fs.mkdir(stagedPath, { recursive: true });
    const fileName = path.basename(filePath);
    await fs.copyFile(filePath, path.join(stagedPath, fileName));
    console.log(`File ${fileName} added to the staging area`);
  } catch (error) {
    console.error("Error adding files to repository:", error);
  }
}

module.exports = { addRepo };
