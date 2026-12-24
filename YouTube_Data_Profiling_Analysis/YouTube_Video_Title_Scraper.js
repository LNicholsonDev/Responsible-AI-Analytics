/* 

Description: Javascript script for YouTube video title scraping
Collects the Rank (video number), Title, Channel Name, URL

Prior to use make sure:
You are signed in to your YouTube channel
You are on Home
Normal personalized recommendations are visible
You do not click videos while collecting

To start:
Go to Chrome or Edge
Press F12 (or right click > inspect)
Sources tab > Snippets > Click New snippet
Name it
Paste this Code
Press Ctrl + enter to run once

Note that YouTube will repeat some recommendations so you may need to run it
many times

Expected output:
Each run collects whatever recommendations YouTube has actually rendered 
on the Home page → downloads one CSV → refresh → repeat. 
Then Python combines the CSVs, removes duplicates, 
and keeps exactly 400 unique videos.
The last line will tell you how many were collected in the run.

*/



(async () => {
    const WAIT_MS = 1200;
    const MAX_ROUNDS = 80;
    const STALL_LIMIT = 8;

    const sleep = ms =>
        new Promise(resolve => setTimeout(resolve, ms));

    const clean = value =>
        String(value || "")
            .replace(/\s+/g, " ")
            .trim();

    const videos = new Map();

    function getVideoId(href) {
        try {
            const url = new URL(href, location.origin);

            if (url.pathname !== "/watch") {
                return null;
            }

            return url.searchParams.get("v");
        } catch {
            return null;
        }
    }

    function badText(text) {
        if (!text) return true;

        const value = clean(text);

        if (!value) return true;

        // Durations such as 4:35 or 1:22:47
        if (/^\d{1,2}:\d{2}(?::\d{2})?$/.test(value)) {
            return true;
        }

        // Common YouTube overlays
        if (
            /^(LIVE|MIX|PLAYLIST|PREMIERE|WATCH LATER)$/i.test(value)
        ) {
            return true;
        }

        return false;
    }

    function findTitle(links) {
        const preferred = [];
        const fallback = [];

        for (const link of links) {
            const titleAttr =
                clean(link.getAttribute("title"));

            const visibleText =
                clean(link.textContent);

            if (!badText(titleAttr)) {
                preferred.push(titleAttr);
            }

            if (!badText(visibleText)) {
                fallback.push(visibleText);
            }
        }

        const candidates =
            preferred.length ? preferred : fallback;

        if (!candidates.length) {
            return "";
        }

        // A real title is normally the longest meaningful
        // visible/title string among links to the same video.
        return candidates.sort(
            (a, b) => b.length - a.length
        )[0];
    }

    function findChannel(links) {
        for (const link of links) {
            let node = link;

            for (let i = 0; i < 8 && node; i++) {
                const channelLink =
                    node.querySelector?.(
                        'a[href^="/@"], ' +
                        'a[href^="/channel/"], ' +
                        'ytd-channel-name a'
                    );

                if (channelLink) {
                    const channel =
                        clean(channelLink.textContent);

                    if (channel) {
                        return channel;
                    }
                }

                node = node.parentElement;
            }
        }

        return "";
    }

    function collect() {
        const groups = new Map();

        for (const link of [...document.links]) {
            if (!link.href.includes("/watch?v=")) {
                continue;
            }

            const videoId =
                getVideoId(link.href);

            if (!videoId) {
                continue;
            }

            if (!groups.has(videoId)) {
                groups.set(videoId, []);
            }

            groups.get(videoId).push(link);
        }

        for (const [videoId, links] of groups) {
            if (videos.has(videoId)) {
                continue;
            }

            const title =
                findTitle(links);

            if (!title) {
                continue;
            }

            videos.set(videoId, {
                video_id: videoId,
                title,
                channel: findChannel(links),
                url:
                    "https://www.youtube.com/watch?v=" +
                    videoId
            });
        }
    }

    let previousCount = -1;
    let stalled = 0;

    for (let round = 1; round <= MAX_ROUNDS; round++) {
        collect();

        console.log(
            `Round ${round}: ${videos.size} unique videos`
        );

        if (videos.size === previousCount) {
            stalled++;
        } else {
            stalled = 0;
        }

        previousCount = videos.size;

        if (stalled >= STALL_LIMIT) {
            break;
        }

        window.scrollBy(
            0,
            window.innerHeight * 1.5
        );

        await sleep(WAIT_MS);
    }

    collect();

    const rows =
        [...videos.values()].map(
            (video, index) => ({
                rank: index + 1,
                ...video
            })
        );

    console.log(
        `FINISHED: ${rows.length} recommendations`
    );

    console.table(rows.slice(0, 15));

    if (!rows.length) {
        console.error(
            "Nothing collected. No CSV created."
        );
        return;
    }

    const headers = [
        "rank",
        "video_id",
        "title",
        "channel",
        "url"
    ];

    const quote = value =>
        `"${String(value ?? "")
            .replaceAll('"', '""')}"`;

    const csv = [
        headers.join(","),
        ...rows.map(
            row =>
                headers
                    .map(h => quote(row[h]))
                    .join(",")
        )
    ].join("\n");

    const blob =
        new Blob(
            [csv],
            { type: "text/csv;charset=utf-8" }
        );

    const url =
        URL.createObjectURL(blob);

    const a =
        document.createElement("a");

    const stamp =
        new Date()
            .toISOString()
            .replace(/[:.]/g, "-");

    a.href = url;
    a.download =
        `youtube_batch_${stamp}.csv`;

    document.body.appendChild(a);
    a.click();
    a.remove();

    URL.revokeObjectURL(url);
})();

