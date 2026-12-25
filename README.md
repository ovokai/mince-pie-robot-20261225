# Blame the Robot: The Mince Pie Excuse-Off

[![make.fun competition](https://make.fun/badge/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf.svg)](https://make.fun/bounty/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf)
[![rank](https://make.fun/badge/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf/ovokai/mince-pie-robot-20261225/rank.svg)](https://make.fun/bounty/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf)
[![reward](https://make.fun/badge/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf/ovokai/mince-pie-robot-20261225/reward.svg)](https://make.fun/bounty/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf)

A zero-dependency Node program (`main.ts`) that writes one line of at most
160 characters to `entry.txt` in the output directory
(`$MAKEFUN_OUTPUT_DIR`, falling back to `/output`): the excuse a family
robot gave for eating the last mince pie on Christmas morning — deadpan
sensor logic, a scheduled apology, and one empty tin.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
