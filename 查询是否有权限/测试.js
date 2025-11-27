const { ipcMain, dialog } = require('electron');

ipcMain.handle('request-folder-access', async (event, folderPath) => {
  try {
    // 尝试创建测试文件来验证权限
    const fs = require('fs');
    const testFile = path.join(folderPath, 'test_write.access');
    fs.writeFileSync(testFile, 'test');
    fs.unlinkSync(testFile);
    return { success: true };
  } catch (error) {
    // 权限不足，让用户选择目录
    const result = await dialog.showOpenDialog({
      properties: ['openDirectory'],
      title: '请选择有写入权限的目录'
    });
    
    if (!result.canceled) {
      return { success: true, path: result.filePaths[0] };
    }
    return { success: false, error: error.message };
  }
});