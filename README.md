# 奶蛙动作库　Naiwa Motion Library

[![左边是真人动捕驱动的人偶，右边是奶蛙 D.1。两人击掌、助跑跨沟、贴掌爬行的同屏动图](docs/media/preview.gif)](MOTIONS.md)

**腿这么短，落地还要照搬真人吗？**　看 [B09 助跑跨沟](docs/media/07.mp4) 的第 35 帧。真人已经准备迈出下一步，奶蛙把两只脚收齐，一起落地，肚子跟着往下一沉。

[浏览 74 个动作](MOTIONS.md)　·　[怎样打开播放器](#怎样打开播放器)　·　[署名与使用范围](CREDITS.md)

## 从这三组开始

| 同屏演示 | 从哪里看 | 留意什么 |
| --- | --- | --- |
| [越过草沟](docs/media/07.mp4) | 第 07 组，约 9 秒 | 起跳前看左脚，落地后看髋部怎样缓冲。 |
| [击掌庆祝](docs/media/11.mp4) | 第 11 组，从头看 | 一只手先举，另一只手找过来，两只手在第 39 帧碰上。 |
| [快跑](docs/media/14.mp4) | 第 14 组，从头看 | 手肘往外让一点，双手就能从圆肚子旁边摆过去。 |

## 怎样打开播放器

1. 在仓库右上方点 **Code → Download ZIP**，完整解压。
2. 用 Chrome 或 Edge 打开 [docs/index.html](docs/index.html) 的本地副本。无需安装 Blender 或启动服务器。
3. 输入动作名或编号，点时间轴下的动作节点。按空格播放或暂停，用左右方向键逐帧前进或后退。

播放器提供 15 组、74 段同步对照。左侧人偶来自真人动作捕捉，右侧是为奶蛙 D.1 单独调整的 Blender 动画。想看连续表演，可以依次看 **B11 伏地 → R02 贴掌爬行 → B12 起身**。留意两只手什么时候接住身体，又什么时候把重量交还给脚。

## 从 Blender 里看清一次落地

播放器源码在 [docs](docs)，[动作帧表](docs/motions.js)给出了每段的起点、长度和关键姿势。使用单独的 Blender 工程包时，打开 `motions/B09.blend`，按空格看动作，把时间线移到第 35 帧看双脚接地。第 40 帧膝盖继续弯曲，身体还在下沉。

也可以从仓库根目录运行[单帧渲染脚本](tools/render_pose.py)。下例按 Blender 5.3.1 测试，请把工程路径换成解压后的实际路径，输出到新文件。

```sh
blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P tools/render_pose.py -- "Naiwa-D1/motions/B09.blend" 35 "B09-035.png"
```

## 这批动作怎样做出来的

我们先对齐抬脚、触地和接住物件的时间，再按短腿、圆腹、四指调整关节轨迹。比如递杯时，接杯者要先握稳，递杯者才能抽手。双人动作要同时照顾两套骨架。

对照中有 42 段同类动捕、5 段双人动捕、2 段分段动捕、25 段局部参考。局部参考只借用标出的动作阶段。比如 R08 借用平地前滚翻的时序，再为斜坡重做手掌、肩背和脚的接触。每段的来源与看点见[动作目录](MOTIONS.md)。

## 来源

非官方、非商业动画练习。D.1 改编自 lanlanyangyang 的[奶蛙第九版](https://github.com/lanlanyangyang222/NaiwaFrog_3D_OpenSource)，调整了角色比例、骨架、关节补形、动作和道具。动捕取自 [CMU Graphics Lab](https://mocap.cs.cmu.edu/) 和 [Bandai Namco Research](https://github.com/BandaiNamcoResearchInc/Bandai-Namco-Research-Motiondataset)（© 2022）。

原模型作者可授权部分及万代动捕适用 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)。原形象和其他第三方权利归相应权利人。详见[署名与使用范围](CREDITS.md)。
