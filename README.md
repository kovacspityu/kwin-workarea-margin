# Workarea Margin (KWin 6)

Global shortcut: **Meta+Shift+M**

Resizes the active normal window to the KWin `WorkArea`, inset by 10 logical
pixels on all four sides. `WorkArea` accounts for reserved panel space. The
window's outer frame geometry (including decorations) is positioned inside
that area.

Install:

```bash
kpackagetool6 --type=KWin/Script -i kwin-workarea-margin
```

Then enable **Workarea Margin** in System Settings → Window Management →
KWin Scripts. If it does not appear immediately, reopen that page.

Assign/change the shortcut in System Settings → Keyboard → Shortcuts →
KWin → “Fit active window to work area (10 px margin)”.

The margin is currently set by `MARGIN = 10` near the top of
`contents/code/main.js`. Change it and reinstall the package to use another
value. Values are logical pixels, which can differ from physical pixels on
scaled displays.

A window whose minimum size exceeds the calculated target cannot physically
fit within all four margins; KWin/application size constraints take precedence.

<img width="600" alt="kwin" src="https://github.com/user-attachments/assets/e9404918-feaa-4faa-826b-8197438c3ee3" />
