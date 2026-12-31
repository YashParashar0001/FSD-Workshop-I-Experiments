const fs = require('fs/promises');
const path = require('path');

async function performFileOperations() {
  const filePath = path.join(__dirname, 'student.txt');
  const renamedPath = path.join(__dirname, 'student_record.txt');

  try {
    // 1. Write file
    await fs.writeFile(filePath, 'Name: Aarav Sharma\nBranch: ECE-B\n');
    console.log('1. File created and written successfully.');

    // 2. Append data
    await fs.appendFile(filePath, 'Subject: FSD Workshop-I (25VA351)\n');
    console.log('2. Data appended successfully.');

    // 3. Read file
    const data = await fs.readFile(filePath, 'utf-8');
    console.log('3. File Content:\n' + data);

    // 4. Rename file
    await fs.rename(filePath, renamedPath);
    console.log('4. File renamed to student_record.txt');

    // 5. Delete file (uncomment if cleanup is desired)
    // await fs.unlink(renamedPath);
    // console.log('5. File deleted.');
  } catch (err) {
    console.error('File Error:', err.message);
  }
}

performFileOperations();
