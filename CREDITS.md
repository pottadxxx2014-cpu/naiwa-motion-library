# 署名与使用范围

[查看全部动作及逐段来源](MOTIONS.md) · [在本机回看](README.md#怎样打开播放器)

本项目是非官方、非商业的 Blender 动画学习作品。请按下列来源保留署名、许可链接和修改说明。各项许可只覆盖相应权利人有权授予的内容。原形象及其他第三方权利归各自权利方，本项目不代表原作方，也不授予第三方权利。

## 角色与动画

**lanlanyangyang** 制作的[《奶蛙 · 第九版》](https://github.com/lanlanyangyang222/NaiwaFrog_3D_OpenSource)是 D.1 的角色基础。原作者对其可授权的原创建模、生成脚本和自渲染预览采用 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)。详见[原作者许可说明](https://github.com/lanlanyangyang222/NaiwaFrog_3D_OpenSource/blob/main/LICENSE)与[许可副本](docs/licenses/Naiwa-v9.txt)。

D.1 调整了角色比例、骨架和肩肘等关节弯曲时的皮肤形变。针对圆腹、短腿和四指重新编排步幅、重心、抓握、落地与双人接触，制作演示道具、灯光和同屏预览。

## 真人动捕

同屏画面左侧的人偶由真人动作捕捉数据驱动。制作时选择动作区间，按需要调整坐标、采样时点、方向和节奏。右侧奶蛙保留主要动作节拍，并按角色比例改编。[逐段目录](MOTIONS.md)列出动作编号和对照范围。

### CMU Graphics Lab

[Carnegie Mellon University Motion Capture Database](https://mocap.cs.cmu.edu/) 提供原始动作。Bruce Hahne 将原数据转换为 MotionBuilder 兼容 BVH，本项目使用[该转换版的存档](https://github.com/una-dinosauria/cmu-mocap)。CMU 允许在项目中使用数据，禁止直接转售原始或转换后的数据。参见[来源与转换说明](docs/licenses/CMU.txt)。

> The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.

### Bandai Namco Research

© 2022 Bandai Namco Research Inc. All Rights Reserved.

[Bandai Namco Research Motiondataset](https://github.com/BandaiNamcoResearchInc/Bandai-Namco-Research-Motiondataset#license) 的[数据集 1](https://github.com/BandaiNamcoResearchInc/Bandai-Namco-Research-Motiondataset/blob/master/dataset/Bandai-Namco-Research-Motiondataset-1/LICENSE) 和[数据集 2](https://github.com/BandaiNamcoResearchInc/Bandai-Namco-Research-Motiondataset/blob/master/dataset/Bandai-Namco-Research-Motiondataset-2/LICENSE) 均按 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) 提供。使用时请保留署名、许可说明与修改记录，仅限非商业用途。[许可全文及免责声明](docs/licenses/CC-BY-NC-4.0.txt)

- 数据集 1 用于 A24、M01、M03、M04、M05、W01 和 W03。A11 左侧对照来自 CMU，奶蛙最后一步的跑姿还参考了数据集 1 的 `dataset-1_run_normal_001.bvh`。
- 数据集 2 用于 M02 和 D01。

相关论文见 Kobayashi 等人（2023）[Motion Capture Dataset for Practical Use of AI-based Motion Editing and Stylization](https://arxiv.org/abs/2306.08861)。

## 联系

如需指出署名、来源或权利问题，可通过[项目 Issues](https://github.com/pottadxxx2014-cpu/naiwa-motion-library/issues) 标明相关文件和动作编号。请勿在公开留言中提交私人信息。
