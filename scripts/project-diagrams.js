import mermaid from "mermaid";
import { select } from "d3-selection";
import { zoom, zoomIdentity } from "d3-zoom";
import zoomIn from "@primer/octicons/build/svg/zoom-in-16.svg";
import zoomOut from "@primer/octicons/build/svg/zoom-out-16.svg";
import reset from "@primer/octicons/build/svg/sync-16.svg";
import up from "@primer/octicons/build/svg/chevron-up-16.svg";
import down from "@primer/octicons/build/svg/chevron-down-16.svg";
import left from "@primer/octicons/build/svg/chevron-left-16.svg";
import right from "@primer/octicons/build/svg/chevron-right-16.svg";

mermaid.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    suppressErrorRendering: true,
    theme: "dark",
    flowchart: { diagramPadding: 48 }
});

function diagramViewer(svgMarkup) {
    const viewer = document.createElement("div");
    viewer.className = "mermaid";
    const viewport = document.createElement("div");
    viewport.innerHTML = svgMarkup; // Mermaid sanitizes the SVG in strict mode.
    const svg = viewport.querySelector("svg");
    const panel = document.createElement("div");
    panel.className = "panel";
    panel.setAttribute("role", "group");
    panel.setAttribute("aria-label", "Diagram controls");
    viewer.append(viewport, panel);

    const area = select(viewport);
    const panZoom = zoom().scaleExtent([0.5, 16]).on("zoom", ({ transform }) => {
        svg.style.transform = `translate(${transform.x}px, ${transform.y}px) scale(${transform.k})`;
    });
    area.call(panZoom);

    const controls = [
        ["Zoom in", zoomIn, () => area.call(panZoom.scaleBy, 4 / 3)],
        ["Zoom out", zoomOut, () => area.call(panZoom.scaleBy, 3 / 4)],
        ["Reset view", reset, () => area.call(panZoom.transform, zoomIdentity)],
        ["Pan up", up, () => area.call(panZoom.translateBy, 0, 100)],
        ["Pan down", down, () => area.call(panZoom.translateBy, 0, -100)],
        ["Pan left", left, () => area.call(panZoom.translateBy, 100, 0)],
        ["Pan right", right, () => area.call(panZoom.translateBy, -100, 0)]
    ];
    for (const [label, icon, action] of controls) {
        const button = document.createElement("button");
        button.type = "button";
        button.setAttribute("aria-label", label);
        button.title = label;
        button.innerHTML = icon;
        button.addEventListener("click", action);
        panel.append(button);
    }
    return viewer;
}

const blocks = document.querySelectorAll("#readme-content pre.mermaid-source");
for (const [index, block] of blocks.entries()) {
    try {
        const { svg } = await mermaid.render(`readme-diagram-${index}`, block.textContent);
        block.replaceWith(diagramViewer(svg));
    } catch (error) {
        console.warn("Could not render README diagram", error);
    }
}
