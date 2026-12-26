/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/** Every string and regex this plugin matches against Discord code or builds URLs from. */
export const PATTERNS = {
    patch: {
        /** The search results header with the "Filters" button. */
        find: '.FiltersHorizontalIcon,size:"sm"',
        /** Right before that button's jsx call, regardless of its prop order. */
        beforeFiltersButton: /(?=\(0,\i\.jsx\)\(\i\.\i,\{[^}]{0,80}?icon:\i\.FiltersHorizontalIcon)/,
    },

    searchQueryStore: "SearchQueryStore",

    /** Discord's search context types, keyed the way it stores search state (checked against its own helper). */
    searchContext: {
        guild: "GUILD",
        dms: "DMS",
    },

    navIds: {
        userContext: "user-context",
        /** The "More" menu of a profile. Discord dropped the older "user-profile-actions" menu. */
        userProfileOverflow: "user-profile-overflow-menu",
        guildContext: "guild-context",
        guildHeaderPopout: "guild-header-popout",
    },

    /** Existing menu items to group ours with; we append to the root when they're missing. */
    anchorItems: {
        user: "user-profile",
        guild: "privacy",
    },

    /** Ids of the items this plugin adds. */
    items: {
        user: "vc-seenbook-user",
        guild: "vc-seenbook-guild",
        open: "vc-seenbook-open",
    },

    /** Seenbook search query prefixes. */
    query: {
        user: "id:",
        guild: "guild:",
    },

    paths: {
        home: "/",
        search: "/people",
    },

    httpsProtocol: "https:",
};
