/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { findGroupChildrenByChildId, NavContextMenuPatchCallback } from "@api/ContextMenu";
import { definePluginSettings } from "@api/Settings";
import { parseUrl } from "@utils/misc";
import definePlugin, { OptionType } from "@utils/types";
import { Guild, User } from "@vencord/discord-types";
import { Menu } from "@webpack/common";
import type { ReactElement } from "react";

import { PATTERNS } from "./patterns";
import { ProfileButton, ProfileButtonProps } from "./ProfileButton";

const settings = definePluginSettings({
    url: {
        type: OptionType.STRING,
        description: "Address of your seenbook server, starting with https. The menu items stay hidden until it's set.",
        default: "",
        isValid: (value: string) => !value || parseUrl(value)?.protocol === PATTERNS.httpsProtocol || "Enter a valid https address."
    },
    userMenuItem: {
        type: OptionType.BOOLEAN,
        description: "Show Search in seenbook in the context menu of users.",
        default: true
    },
    guildMenuItem: {
        type: OptionType.BOOLEAN,
        description: "Show Search in seenbook in the context menu of servers.",
        default: true
    },
});

function seenbookUrl(path: string, params?: Record<string, string>) {
    const base = parseUrl(settings.store.url);
    if (base?.protocol !== PATTERNS.httpsProtocol) return null;
    const url = new URL(path, base);
    if (params) for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
    return url.href;
}

function open(path: string, params?: Record<string, string>) {
    const url = seenbookUrl(path, params);
    if (url) VencordNative.native.openExternal(url);
}

const search = (query: string) => open(PATTERNS.paths.search, { q: query });

function addItem(children: Array<ReactElement | null>, anchorId: string, item: ReactElement) {
    const group = findGroupChildrenByChildId(anchorId, children);
    (group ?? children).push(item);
}

const UserMenuPatch: NavContextMenuPatchCallback = (children, { user }: { user?: User; }) => {
    if (!user || !settings.store.userMenuItem || !seenbookUrl(PATTERNS.paths.home)) return;
    addItem(children, PATTERNS.anchorItems.user,
        <Menu.MenuItem id={PATTERNS.items.user}label="Search in seenbook" action={() => search(PATTERNS.query.user + user.id)} />);
};

const GuildMenuPatch: NavContextMenuPatchCallback = (children, { guild }: { guild?: Guild; }) => {
    if (!guild || !settings.store.guildMenuItem || !seenbookUrl(PATTERNS.paths.home)) return;
    addItem(children, PATTERNS.anchorItems.guild,
        <Menu.MenuItem id={PATTERNS.items.guild}label="Search in seenbook" action={() => search(PATTERNS.query.guild + guild.id)} />);
};

export default definePlugin({
    name: "SeenBook",
    description: "Searches people and servers in your own seenbook server, and adds a Profile button to message search for the user it is filtered on. Clicking sends the user or server ID to that server in the address.",
    authors: [{ name: "Bluscream", id: 467777925790564352n }],
    settings,

    patches: [
        {
            find: PATTERNS.patch.find,
            replacement: {
                match: PATTERNS.patch.beforeFiltersButton,
                replace: "$self.renderProfileButton(arguments[0].searchContext),"
            }
        }
    ],

    renderProfileButton: (searchContext: ProfileButtonProps["searchContext"]) => <ProfileButton searchContext={searchContext} />,

    contextMenus: {
        [PATTERNS.navIds.userContext]: UserMenuPatch,
        [PATTERNS.navIds.userProfileOverflow]: UserMenuPatch,
        [PATTERNS.navIds.guildContext]: GuildMenuPatch,
        [PATTERNS.navIds.guildHeaderPopout]: GuildMenuPatch,
    },

    toolboxActions() {
        if (!seenbookUrl(PATTERNS.paths.home)) return null;
        return <Menu.MenuItem id={PATTERNS.items.open}label="Open seenbook" action={() => open(PATTERNS.paths.home)} />;
    },
});
