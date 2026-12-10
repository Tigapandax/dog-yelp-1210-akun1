# Dog Yelp Review — Mailman

![make.fun](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9.svg)

Entry for the make.fun bounty **A Dog's One-Line Yelp Review**: one short Yelp review written by a dog about an everyday person, with the dog's own priorities (doorbell, territory, a daily victory) driving the star rating.

[![Rank](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/Tigapandax/dog-yelp-1210-akun1/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![Reward](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/Tigapandax/dog-yelp-1210-akun1/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)

## How it works

`main.ts` (Node 22, program/v1) self-tests the entry against the bounty gate (UTF-8 text, 1–200 characters, one line, star rating present; five bad examples must be rejected), then writes the review to `/output/entry.txt` (`MAKEFUN_OUTPUT_DIR` overrides the directory for local runs), reads it back, and prints the text with its character and byte counts.

## Run locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
