/*
 * Workarea Margin — KDE Plasma 6 / KWin 6
 *
 * Fits the active normal window inside the usable work area, leaving
 * the configured margin on all four sides. WorkArea accounts for
 * panel reservations (struts).
 */

"use strict";

var MARGIN = 10; // logical pixels on each side

function fitActiveWindow() {
    var win = workspace.activeWindow;

    if (!win || win.deleted) {
        return;
    }

    // Skip panels, desktop windows, dialogs, popups and non-resizable windows.
    if (!win.normalWindow || win.specialWindow || !win.resizeable) {
        return;
    }

    if (win.fullScreen) {
        win.fullScreen = false;
    }
    win.setMaximize(false, false);

    // Remove a quick-tile association, if present.
    if (win.tile) {
        win.tile = null;
    }

    // WorkArea respects panel reservations and is specific to this window's
    // output and desktop. PlacementArea is not used because it may ignore
    // panel struts.
    var area = workspace.clientArea(KWin.WorkArea, win);

    var x = area.x + MARGIN;
    var y = area.y + MARGIN;
    var width = Math.max(1, area.width - 2 * MARGIN);
    var height = Math.max(1, area.height - 2 * MARGIN);

    // frameGeometry includes the window decoration.
    win.frameGeometry = {
        x: x,
        y: y,
        width: width,
        height: height
    };
}

registerShortcut(
    "Fit active window to work area (10 px margin)",
    "Fit active window to work area with 10 px margins",
    "Meta+Shift+M",
    fitActiveWindow
);
