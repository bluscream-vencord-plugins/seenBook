# SeenBook

Equicord user plugin that connects Discord to your own seenbook server.

- **Search in seenbook** in the user and server right-click menus, and in the profile actions menu.
- **Open seenbook** in the Equicord toolbox.
- A **Profile** button in message search results, for the user the search is filtered on (from: or mentions:).

## Setup

Set **Address** in the plugin settings to your seenbook server, for example `https://seenbook.example.com`. Only https addresses are accepted. The menu items and the toolbox action stay hidden until an address is set.

## Privacy

Clicking a seenbook item opens your browser at your server with the user or server ID in the address (`/people?q=id:<user id>` or `/people?q=guild:<server id>`). Those IDs can end up in your browser history and your server's access logs. Nothing is sent unless you click.

## Install

```sh
cd src/userplugins
git clone https://github.com/bluscream-vencord-plugins/seenBook
```

Rebuild Equicord and enable SeenBook. Update with `git pull`.
