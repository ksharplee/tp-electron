const { FusesPlugin } = require('@electron-forge/plugin-fuses')
const { FuseV1Options, FuseVersion } = require('@electron/fuses')

module.exports = {
  packagerConfig: {
    asar: true,
    // 确保 Vite 构建的 dist 目录被正确包含
    extraResource: ['./dist'],
  },
  rebuildConfig: {},
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {
        name: 'TP_Future_Factory_Tablet',
        setupExe: 'TP_Future_Factory_Tablet_Installer.exe',
        noMsi: true,
        authors: 'TP',
        description: '平板程序（台检/分检/尾检）',
        version: '1.0.0', // 确保与 package.json 一致
        setupIcon: './assets/icon.ico', // 确保存在
        iconUrl: 'https://cdn-icons-png.flaticon.com/128/1289/1289996.png', // 替换为实际 URL
        // certificateFile: 'path/to/your/certificate.pfx', // 可选：签名证书路径
        // certificatePassword: '123456', // 可选：证书密码
      },
    },
    {
      name: '@electron-forge/maker-zip',
      platforms: ['darwin'],
    },
    {
      name: '@electron-forge/maker-deb',
      config: {},
    },
    {
      name: '@electron-forge/maker-rpm',
      config: {},
    },
  ],
  publishers: [
    {
      name: '@electron-forge/publisher-github',
      config: {
        repository: {
          owner: 'TP',
          name: 'tp-electron',
        },
        prerelease: false,
        draft: true, // 草稿模式，true 便于手动审核
      },
    },
  ],
  plugins: [
    {
      name: '@electron-forge/plugin-auto-unpack-natives',
      config: {},
    },
    // Fuses are used to enable/disable various Electron functionality
    // at package time, before code signing the application
    new FusesPlugin({
      version: FuseVersion.V1,
      [FuseV1Options.RunAsNode]: false,
      [FuseV1Options.EnableCookieEncryption]: true,
      [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
      [FuseV1Options.EnableNodeCliInspectArguments]: false,
      [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
      [FuseV1Options.OnlyLoadAppFromAsar]: true,
    }),
  ],
}
