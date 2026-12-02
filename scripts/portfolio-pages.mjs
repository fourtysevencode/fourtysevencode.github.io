// Render the editorial portfolio sections as static pages alongside the projects.
export function renderPortfolioPages({ honors, volunteering, site, author, escapeHtml, jsonLd, iconTags }) {
    const person = { "@type": "Person", name: author, url: `${site}/` };
    const home = { title: "Home", path: "/" };
    const honorsIndex = { title: "Honors", path: "/honors/" };
    const monthYear = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" });

    function page({ path, title, description, parent = home, detail = false, image, schema, body }) {
        const url = `${site}${path}`;
        const fullTitle = escapeHtml(`${title} · ${author}`);
        const metaDescription = escapeHtml(description);
        const breadcrumbs = detail ? [home, parent, { title, path }] : [home, { title, path }];
        const structuredData = jsonLd({
            "@context": "https://schema.org",
            "@type": "WebPage",
            url,
            name: title,
            description,
            author: person,
            breadcrumb: {
                "@type": "BreadcrumbList",
                itemListElement: breadcrumbs.map((entry, i) => ({
                    "@type": "ListItem", position: i + 1, name: entry.title, item: `${site}${entry.path}`
                }))
            },
            ...schema
        });
        const imageTags = image ? `
    <meta property="og:image" content="${escapeHtml(new URL(image.src, site).href)}">
    <meta property="og:image:alt" content="${escapeHtml(image.alt)}">
    <meta name="twitter:image" content="${escapeHtml(new URL(image.src, site).href)}">
    <meta name="twitter:image:alt" content="${escapeHtml(image.alt)}">` : "";

        const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${fullTitle}</title>
    <meta name="description" content="${metaDescription}">
    <meta name="author" content="${escapeHtml(author)}">
    <meta name="robots" content="index, follow">
    <meta name="theme-color" content="#1e1e1e">
    <link rel="canonical" href="${escapeHtml(url)}">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${fullTitle}">
    <meta property="og:description" content="${metaDescription}">
    <meta property="og:url" content="${escapeHtml(url)}">
    <meta property="og:site_name" content="${escapeHtml(author)}">
    <meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}">
    <meta name="twitter:title" content="${fullTitle}">
    <meta name="twitter:description" content="${metaDescription}">${imageTags}
    ${structuredData}
    ${iconTags}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/assets/projects.css">
</head>
<body>
    <a class="skip-link" href="#main">Skip to content</a>
    <div class="page${detail ? " narrow" : ""}">
        <a class="back" href="${parent.path}"><span aria-hidden="true">&lt;--</span>${parent.title}</a>
        <main id="main">
${body}
        </main>
    </div>
</body>
</html>
`;
        return { path, title, description, html };
    }

    function awardMeta({ issuer, date }) {
        const label = monthYear.format(new Date(`${date}-01T00:00:00Z`));
        return `<p class="meta"><span>${escapeHtml(issuer)}</span> <time datetime="${escapeHtml(date)}">${label}</time></p>`;
    }

    function sourceLink(source) {
        return `<div class="actions"><a class="button" href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.label)}</a></div>`;
    }

    function imageHtml(image, className) {
        return `<img class="${className}" src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async">`;
    }

    const slugs = new Set();
    const detailPages = honors.map((honor) => {
        if (typeof honor.slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(honor.slug) || slugs.has(honor.slug)) {
            throw new Error(`Invalid or duplicate honor slug for ${honor.title}`);
        }
        slugs.add(honor.slug);
        return page({
            path: `/honors/${honor.slug}/`,
            title: honor.title,
            description: honor.summary,
            parent: honorsIndex,
            detail: true,
            image: honor.images[0],
            schema: {
                about: { ...person, award: honor.title },
                image: honor.images.map((image) => new URL(image.src, site).href),
                citation: honor.source.url
            },
            body: `            <header class="project-header">
                <h1 class="project-title">${escapeHtml(honor.title)}</h1>
                ${awardMeta(honor)}
                <p class="intro">${escapeHtml(honor.summary)}</p>
                ${sourceLink(honor.source)}
            </header>
            <div class="markdown">
                ${(honor.paragraphs || []).map((text) => `<p>${escapeHtml(text)}</p>`).join("\n                ")}
                ${honor.images.map((image) => imageHtml(image, "honor-photo")).join("\n                ")}
            </div>`
        });
    });

    const cards = honors.map((honor, i) => `
                <li>
                    <article class="card">
                        ${imageHtml(honor.images[0], "honor-preview")}
                        <h2>${escapeHtml(honor.title)}</h2>
                        ${awardMeta(honor)}
                        <p class="desc">${escapeHtml(honor.summary)}</p>
                        <div class="actions">
                            <a class="button primary" href="${detailPages[i].path}" aria-label="Read more about ${escapeHtml(honor.title)}">View More</a>
                        </div>
                    </article>
                </li>`);

    const listing = page({
        ...honorsIndex,
        description: `${author}’s game jam, hackathon and capture-the-flag awards from Haven Bangalore, Ascendant, AMAYAM and Invictus, with results and photos.`,
        schema: {
            "@type": "CollectionPage",
            about: person,
            mainEntity: {
                "@type": "ItemList",
                itemListElement: detailPages.map((honor, i) => ({
                    "@type": "ListItem", position: i + 1, name: honor.title, url: `${site}${honor.path}`
                }))
            }
        },
        body: `            <h1>Honors</h1>
            <p class="status">${honors.length} ${honors.length === 1 ? "honor" : "honors"}</p>
            <ul class="grid" aria-label="Honors and awards">${cards.join("")}
            </ul>`
    });

    const roles = volunteering.map((entry) => `
                <li>
                    <article class="card">
                        <h2>${escapeHtml(entry.organization)}</h2>
                        <p class="meta"><span>${escapeHtml(entry.role)}</span> <span>${escapeHtml(entry.date)}</span></p>
                        ${entry.paragraphs.map((text) => `<p class="desc">${escapeHtml(text)}</p>`).join("\n                        ")}
                        ${sourceLink(entry.source)}
                    </article>
                </li>`);
    const organizations = volunteering.map((entry) => entry.organization);
    const volunteerPage = page({
        path: "/volunteering/",
        title: "Volunteering",
        description: `${author}’s volunteering includes project reviews and mentoring for Hack Club Terra, plus mental health awareness videos and fundraising for Samanvay.`,
        schema: {
            about: person,
            mentions: organizations.map((name) => ({ "@type": "Organization", name }))
        },
        body: `            <h1 class="volunteering-title">Volunteering</h1>
            <ul class="grid" aria-label="Volunteering">${roles.join("")}
            </ul>`
    });
    return [listing, ...detailPages, volunteerPage];
}
